-- =====================================================================
-- SKP Downconvert · Supabase Production Schema v3 (Login-Gated Quota + Annual Plan)
-- Tiers: Free Daily (Login Required, 1/day <= 20MB) + Pack5 ($4.90) + Monthly ($9.90) + Yearly ($24.90/yr)
-- =====================================================================

-- 1. Profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  plan text not null default 'free' check (plan in ('free', 'pack5', 'monthly', 'yearly')),
  plan_expires_at timestamptz,
  credits integer not null default 0 check (credits >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles add column if not exists plan_expires_at timestamptz;
alter table public.profiles drop constraint if exists profiles_plan_check;
alter table public.profiles add constraint profiles_plan_check
  check (plan in ('free', 'pack5', 'monthly', 'yearly'));

-- 2. Orders table (Idempotent Stripe payment ledger)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  email text,
  stripe_session_id text unique not null,
  plan text not null check (plan in ('single', 'pack5', 'monthly', 'yearly')),
  amount_cents integer not null default 0,
  credits_granted integer not null default 0,
  file_id text,
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

alter table public.orders drop constraint if exists orders_plan_check;
alter table public.orders add constraint orders_plan_check
  check (plan in ('single', 'pack5', 'monthly', 'yearly'));

-- 3. Conversion jobs table
create table if not exists public.conversion_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  file_id text,
  file_name text not null,
  file_size_mb numeric(10, 2),
  source_version text,
  target_version text not null,
  status text not null default 'success' check (status in ('success', 'failed')),
  error_message text,
  duration_ms integer,
  landing_path text,
  referrer text,
  utm_source text,
  created_at timestamptz not null default now()
);

alter table public.conversion_jobs add column if not exists landing_path text;
alter table public.conversion_jobs add column if not exists referrer text;
alter table public.conversion_jobs add column if not exists utm_source text;

-- 4. Daily Free Quota Ledger (Account-bound: user:<uuid>, resets UTC daily)
create table if not exists public.daily_quota_usage (
  quota_key text not null,
  usage_date date not null default (now() at time zone 'utc')::date,
  used_count integer not null default 0 check (used_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (quota_key, usage_date)
);

-- Indexes
create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_user_id on public.orders (user_id);
create index if not exists idx_jobs_created_at on public.conversion_jobs (created_at desc);
create index if not exists idx_jobs_user_id on public.conversion_jobs (user_id);
create index if not exists idx_daily_quota_date on public.daily_quota_usage (usage_date desc);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.conversion_jobs enable row level security;
alter table public.daily_quota_usage enable row level security;

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users read own orders" on public.orders;
create policy "Users read own orders"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users read own conversion jobs" on public.conversion_jobs;
create policy "Users read own conversion jobs"
  on public.conversion_jobs for select
  using (auth.uid() = user_id);

-- Trigger: Automatically create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, plan, credits)
  values (new.id, coalesce(new.email, ''), 'free', 0)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RPC 1: Atomically grant pack5 credits, 30-day monthly pass, or 365-day yearly pass
create or replace function public.grant_order_credits(
  p_user_id uuid,
  p_email text,
  p_stripe_session_id text,
  p_plan text,
  p_amount_cents integer,
  p_credits integer,
  p_file_id text default null
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_inserted integer;
begin
  insert into public.orders (
    user_id, email, stripe_session_id, plan, amount_cents, credits_granted, file_id, status
  )
  values (
    p_user_id, p_email, p_stripe_session_id, p_plan, p_amount_cents, p_credits, p_file_id, 'paid'
  )
  on conflict (stripe_session_id) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then
    return false;
  end if;

  if p_user_id is not null then
    if p_plan = 'yearly' then
      update public.profiles
      set
        plan = 'yearly',
        plan_expires_at = greatest(coalesce(plan_expires_at, now()), now()) + interval '365 days',
        updated_at = now()
      where id = p_user_id;
    elsif p_plan = 'monthly' then
      update public.profiles
      set
        plan = case when plan = 'yearly' and plan_expires_at > now() then 'yearly' else 'monthly' end,
        plan_expires_at = greatest(coalesce(plan_expires_at, now()), now()) + interval '30 days',
        updated_at = now()
      where id = p_user_id;
    elsif p_credits > 0 then
      update public.profiles
      set
        credits = credits + p_credits,
        plan = case
          when plan in ('yearly', 'monthly') and plan_expires_at > now() then plan
          else 'pack5'
        end,
        updated_at = now()
      where id = p_user_id;
    end if;
  end if;

  return true;
end;
$$;

-- RPC 2: Atomically consume 1 credit (or allow unlimited for active monthly / yearly)
create or replace function public.consume_conversion_credit(p_user_id uuid)
returns table(allowed boolean, remaining_credits integer, current_plan text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_plan text;
  v_credits integer;
  v_expires timestamptz;
begin
  select plan, credits, plan_expires_at into v_plan, v_credits, v_expires
  from public.profiles
  where id = p_user_id
  for update;

  if not found then
    return query select false, 0, 'free'::text;
    return;
  end if;

  if v_plan in ('monthly', 'yearly') and v_expires is not null and v_expires > now() then
    return query select true, v_credits, v_plan;
    return;
  end if;

  if v_credits > 0 then
    update public.profiles
    set credits = credits - 1, updated_at = now()
    where id = p_user_id;

    return query select true, v_credits - 1, v_plan;
    return;
  end if;

  return query select false, 0, v_plan;
end;
$$;
