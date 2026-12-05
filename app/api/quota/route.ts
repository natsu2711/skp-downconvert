import { NextRequest, NextResponse } from 'next/server';
import {
  getSupabaseAdmin,
  getUserFromAuthHeader,
} from '../../../lib/supabase';

const FREE_MAX_MB = 20;
const DAILY_FREE_LIMIT = 1;
const PAID_MAX_MB = 200;

// In-memory fallback ledger if Supabase daily_quota_usage table is not yet migrated
const memoryDailyLedger = new Map<string, number>();

function getUtcDateKey() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
}

async function readDailyUsedCount(quotaKey: string, dateKey: string): Promise<number> {
  const admin = getSupabaseAdmin();
  if (admin) {
    try {
      const { data, error } = await admin
        .from('daily_quota_usage')
        .select('used_count')
        .eq('quota_key', quotaKey)
        .eq('usage_date', dateKey)
        .maybeSingle();
      if (!error) {
        return data?.used_count ?? 0;
      }
    } catch {
      // fallback below
    }
  }
  return memoryDailyLedger.get(`${quotaKey}:${dateKey}`) ?? 0;
}

async function incrementDailyUsedCount(quotaKey: string, dateKey: string): Promise<number> {
  const current = await readDailyUsedCount(quotaKey, dateKey);
  const nextCount = current + 1;

  const admin = getSupabaseAdmin();
  if (admin) {
    try {
      const { error } = await admin.from('daily_quota_usage').upsert(
        {
          quota_key: quotaKey,
          usage_date: dateKey,
          used_count: nextCount,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'quota_key,usage_date' }
      );
      if (!error) return nextCount;
    } catch {
      // fallback below
    }
  }

  memoryDailyLedger.set(`${quotaKey}:${dateKey}`, nextCount);
  return nextCount;
}

async function resolveQuotaState(req: NextRequest) {
  const user = await getUserFromAuthHeader(req.headers.get('authorization'));
  const dateKey = getUtcDateKey();

  if (!user) {
    return {
      authenticated: false,
      requiresAuthForDownload: true,
      plan: 'free' as const,
      planExpiresAt: null,
      credits: 0,
      isUnlimited: false,
      dailyLimit: DAILY_FREE_LIMIT,
      usedToday: 0,
      dailyRemaining: DAILY_FREE_LIMIT,
      freeMaxMb: FREE_MAX_MB,
      paidMaxMb: PAID_MAX_MB,
      resetDateUtc: dateKey,
      quotaKey: null as string | null,
    };
  }

  const quotaKey = `user:${user.id}`;
  let plan: 'free' | 'pack5' | 'monthly' | 'yearly' = 'free';
  let credits = 0;
  let planExpiresAt: string | null = null;
  let isUnlimited = false;

  const admin = getSupabaseAdmin();
  if (admin) {
    const { data: profile } = await admin
      .from('profiles')
      .select('plan, credits, plan_expires_at')
      .eq('id', user.id)
      .maybeSingle();

    if (profile) {
      plan = (profile.plan as any) || 'free';
      credits = profile.credits || 0;
      planExpiresAt = profile.plan_expires_at || null;
      if (
        (plan === 'monthly' || plan === 'yearly') &&
        planExpiresAt &&
        new Date(planExpiresAt).getTime() > Date.now()
      ) {
        isUnlimited = true;
      }
    }
  }

  const usedToday = await readDailyUsedCount(quotaKey, dateKey);
  const dailyRemaining = isUnlimited
    ? 999
    : Math.max(0, DAILY_FREE_LIMIT - usedToday);

  return {
    authenticated: true,
    requiresAuthForDownload: false,
    plan,
    planExpiresAt,
    credits,
    isUnlimited,
    dailyLimit: DAILY_FREE_LIMIT,
    usedToday,
    dailyRemaining,
    freeMaxMb: FREE_MAX_MB,
    paidMaxMb: PAID_MAX_MB,
    resetDateUtc: dateKey,
    quotaKey,
  };
}

export async function GET(req: NextRequest) {
  try {
    const state = await resolveQuotaState(req);
    return NextResponse.json({
      authenticated: state.authenticated,
      requiresAuthForDownload: state.requiresAuthForDownload,
      plan: state.plan,
      planExpiresAt: state.planExpiresAt,
      credits: state.credits,
      isUnlimited: state.isUnlimited,
      dailyLimit: state.dailyLimit,
      usedToday: state.usedToday,
      dailyRemaining: state.dailyRemaining,
      freeMaxMb: state.freeMaxMb,
      paidMaxMb: state.paidMaxMb,
      resetDateUtc: state.resetDateUtc,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Unable to check quota' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const fileSizeMb = Number(body.fileSizeMb || 0);

    const state = await resolveQuotaState(req);

    // Strictly require login before downloading!
    if (!state.authenticated || !state.quotaKey) {
      return NextResponse.json(
        {
          allowed: false,
          reason: 'auth_required',
          error:
            'Please sign in free to download your converted file and claim your 1 free conversion per day (up to 20 MB).',
        },
        { status: 401 }
      );
    }

    if (state.isUnlimited) {
      return NextResponse.json({
        allowed: true,
        reason: 'unlimited',
        dailyRemaining: 999,
        freeMaxMb: state.paidMaxMb,
      });
    }

    if (fileSizeMb > state.freeMaxMb) {
      return NextResponse.json(
        {
          allowed: false,
          reason: 'size_exceeded',
          freeMaxMb: state.freeMaxMb,
          dailyRemaining: state.dailyRemaining,
          error: `This model (${fileSizeMb.toFixed(1)} MB) exceeds the ${state.freeMaxMb} MB free daily limit. Upgrade to unlock files up to 200 MB.`,
        },
        { status: 402 }
      );
    }

    if (state.dailyRemaining <= 0) {
      return NextResponse.json(
        {
          allowed: false,
          reason: 'quota_exhausted',
          freeMaxMb: state.freeMaxMb,
          dailyRemaining: 0,
          error:
            'Today’s 1 free download has been used (resets at 00:00 UTC). Upgrade to a 5-File Pack ($4.90), Monthly Pro ($9.90), or Annual Pro ($24.90/yr).',
        },
        { status: 402 }
      );
    }

    const nextUsed = await incrementDailyUsedCount(
      state.quotaKey,
      state.resetDateUtc
    );

    return NextResponse.json({
      allowed: true,
      reason: 'free_daily',
      usedToday: nextUsed,
      dailyRemaining: Math.max(0, DAILY_FREE_LIMIT - nextUsed),
      freeMaxMb: state.freeMaxMb,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Unable to verify free quota' },
      { status: 500 }
    );
  }
}
