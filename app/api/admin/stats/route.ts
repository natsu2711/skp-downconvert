import { NextRequest, NextResponse } from 'next/server';
import {
  getSupabaseAdmin,
  getUserFromAuthHeader,
  isAdminEmail,
} from '../../../../lib/supabase';

export async function GET(req: NextRequest) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: 'Supabase admin credentials are not configured.' },
      { status: 503 }
    );
  }

  const user = await getUserFromAuthHeader(req.headers.get('authorization'));
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isAdminEmail(user.email)) {
    return NextResponse.json(
      { error: 'Forbidden: your email is not in ADMIN_EMAILS.' },
      { status: 403 }
    );
  }

  const [
    { count: totalUsers },
    { data: orders },
    { data: jobs },
  ] = await Promise.all([
    admin.from('profiles').select('id', { count: 'exact', head: true }),
    admin
      .from('orders')
      .select('id, email, plan, amount_cents, credits_granted, status, created_at')
      .order('created_at', { ascending: false })
      .limit(200),
    admin
      .from('conversion_jobs')
      .select('id, file_name, file_size_mb, source_version, target_version, status, error_message, duration_ms, created_at')
      .order('created_at', { ascending: false })
      .limit(200),
  ]);

  const safeOrders = orders || [];
  const safeJobs = jobs || [];

  const totalRevenueCents = safeOrders.reduce(
    (sum, o) => sum + Number(o.amount_cents || 0),
    0
  );
  const successJobs = safeJobs.filter((j) => j.status === 'success').length;
  const successRate =
    safeJobs.length > 0
      ? Number(((successJobs / safeJobs.length) * 100).toFixed(1))
      : 100;

  const targetCounts: Record<string, number> = {};
  for (const job of safeJobs) {
    const ver = job.target_version || 'unknown';
    targetCounts[ver] = (targetCounts[ver] || 0) + 1;
  }

  const topTargetVersions = Object.entries(targetCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([version, count]) => ({ version, count }));

  return NextResponse.json({
    summary: {
      totalUsers: totalUsers || 0,
      totalOrders: safeOrders.length,
      totalRevenueUsd: Number((totalRevenueCents / 100).toFixed(2)),
      totalConversions: safeJobs.length,
      successRate,
    },
    topTargetVersions,
    recentOrders: safeOrders.slice(0, 20),
    recentJobs: safeJobs.slice(0, 20),
  });
}
