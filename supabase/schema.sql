-- =====================================================================
-- SKP Downconvert · Supabase Production Schema (3 Core Tables + RPCs)
-- Run this entire script once in Supabase Dashboard -> SQL Editor
-- =====================================================================

-- 1. Profiles table (User account, plan tier, and credit balance)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  plan text not null default 'free' check (plan in ('free', 'pack5', 'lifetime')),
  credits integer not null default 0 check (credits >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Orders table (Idempotent Stripe / Creem payment ledger)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  email text,
  stripe_session_id text unique not null,
  plan text not null check (plan in ('single', 'pack5', 'lifetime')),
  amount_cents integer not null default 0,
  credits_granted integer not null default 0,
  file_id text,
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

-- 3. Conversion jobs table (Usage analytics, error tracking & auto-refund audit)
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
  created_at timestamptz not null default now()
);

-- Indexes for fast admin queries
create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_user_id on public.orders (user_id);
create index if not exists idx_jobs_created_at on public.conversion_jobs (created_at desc);
create index if not exists idx_jobs_user_id on public.conversion_jobs (user_id);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.conversion_jobs enable row level security;

-- Users can only read their own profile, orders, and conversion history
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

-- Trigger: Automatically create a profile row whenever a new user signs up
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

-- RPC 1: Atomically grant credits / lifetime pass after verified Stripe webhook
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
  -- Idempotency check via unique stripe_session_id
  insert into public.orders (
    user_id, email, stripe_session_id, plan, amount_cents, credits_granted, file_id, status
  )
  values (
    p_user_id, p_email, p_stripe_session_id, p_plan, p_amount_cents, p_credits, p_file_id, 'paid'
  )
  on conflict (stripe_session_id) do nothing;

  get diagnostics v_inserted = row_count;
  if v_inserted = 0 then
    return false; -- Already processed
  end if;

  if p_user_id is not null then
    if p_plan = 'lifetime' then
      update public.profiles
      set plan = 'lifetime', updated_at = now()
      where id = p_user_id;
    elsif p_credits > 0 then
      update public.profiles
      set
        credits = credits + p_credits,
        plan = case when plan = 'lifetime' then 'lifetime' else p_plan end,
        updated_at = now()
      where id = p_user_id;
    end if;
  end if;

  return true;
end;
$$;

-- RPC 2: Atomically consume 1 credit (or allow unlimited for lifetime users)
create or replace function public.consume_conversion_credit(p_user_id uuid)
returns table(allowed boolean, remaining_credits integer, current_plan text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_plan text;
  v_credits integer;
begin
  select plan, credits into v_plan, v_credits
  from public.profiles
  where id = p_user_id
  for update;

  if not found then
    return query select false, 0, 'free'::text;
    return;
  end if;

  if v_plan = 'lifetime' then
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
