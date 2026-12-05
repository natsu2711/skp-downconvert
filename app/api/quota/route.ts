import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  getSupabaseAdmin,
  getUserFromAuthHeader,
} from '../../../lib/supabase';

const GUEST_FREE_MAX_MB = 10;
const USER_FREE_MAX_MB = 20;
const DAILY_FREE_LIMIT = 1;
const PAID_MAX_MB = 200;

// In-memory fallback ledger when Supabase daily_quota_usage table is not yet migrated
const memoryDailyLedger = new Map<string, number>();

function getUtcDateKey() {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown-ip';
}

function hashValue(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex').slice(0, 20);
}

function buildQuotaKey(userId: string | null, ip: string, fp: string): string {
  if (userId) return `user:${userId}`;
  const ipHash = hashValue(ip);
  const fpHash = hashValue(fp || 'no-fp');
  return `anon:${ipHash}:${fpHash}`;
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
      // fall back to in-memory ledger if migration hasn't been applied yet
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
      if (!error) {
        return nextCount;
      }
    } catch {
      // fall through to memory fallback
    }
  }

  memoryDailyLedger.set(`${quotaKey}:${dateKey}`, nextCount);
  return nextCount;
}

async function resolveQuotaState(req: NextRequest, fp: string) {
  const user = await getUserFromAuthHeader(req.headers.get('authorization'));
  const ip = getClientIp(req);
  const dateKey = getUtcDateKey();
  const quotaKey = buildQuotaKey(user?.id || null, ip, fp);

  let plan: 'free' | 'pack5' | 'monthly' | 'lifetime' = 'free';
  let credits = 0;
  let planExpiresAt: string | null = null;
  let isUnlimited = false;

  if (user) {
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
        if (plan === 'lifetime') {
          isUnlimited = true;
        } else if (
          plan === 'monthly' &&
          planExpiresAt &&
          new Date(planExpiresAt).getTime() > Date.now()
        ) {
          isUnlimited = true;
        }
      }
    }
  }

  const usedToday = await readDailyUsedCount(quotaKey, dateKey);
  const dailyRemaining = isUnlimited
    ? 999
    : Math.max(0, DAILY_FREE_LIMIT - usedToday);
  const freeMaxMb = user ? USER_FREE_MAX_MB : GUEST_FREE_MAX_MB;

  return {
    authenticated: Boolean(user),
    plan,
    planExpiresAt,
    credits,
    isUnlimited,
    dailyLimit: DAILY_FREE_LIMIT,
    usedToday,
    dailyRemaining,
    freeMaxMb,
    paidMaxMb: PAID_MAX_MB,
    resetDateUtc: dateKey,
    quotaKey,
  };
}

export async function GET(req: NextRequest) {
  try {
    const fp = req.nextUrl.searchParams.get('fp') || '';
    const state = await resolveQuotaState(req, fp);
    return NextResponse.json({
      authenticated: state.authenticated,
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
    const fp = String(body.fp || '');
    const fileSizeMb = Number(body.fileSizeMb || 0);

    const state = await resolveQuotaState(req, fp);

    // Unlimited members always pass without consuming daily quota
    if (state.isUnlimited) {
      return NextResponse.json({
        allowed: true,
        reason: 'unlimited',
        dailyRemaining: 999,
        freeMaxMb: state.paidMaxMb,
      });
    }

    // File size gate for free tier
    if (fileSizeMb > state.freeMaxMb) {
      return NextResponse.json(
        {
          allowed: false,
          reason: 'size_exceeded',
          freeMaxMb: state.freeMaxMb,
          dailyRemaining: state.dailyRemaining,
          error: state.authenticated
            ? `This model (${fileSizeMb.toFixed(1)} MB) exceeds the ${state.freeMaxMb} MB free daily limit. Upgrade to unlock files up to 200 MB.`
            : `This model (${fileSizeMb.toFixed(1)} MB) exceeds the ${state.freeMaxMb} MB guest limit. Sign in free for 20 MB, or upgrade for 200 MB.`,
        },
        { status: 402 }
      );
    }

    // Daily count gate
    if (state.dailyRemaining <= 0) {
      return NextResponse.json(
        {
          allowed: false,
          reason: 'quota_exhausted',
          freeMaxMb: state.freeMaxMb,
          dailyRemaining: 0,
          error:
            'Today’s 1 free download has been used (resets at 00:00 UTC). Upgrade to a 5-File Pack ($4.90), Monthly Pro ($9.90), or Studio Lifetime ($24.90).',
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
