import { NextRequest, NextResponse } from 'next/server';
import {
  getSupabaseAdmin,
  getUserFromAuthHeader,
  isAdminEmail,
} from '../../../../lib/supabase';

export async function GET(req: NextRequest) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json({
      configured: false,
      profile: null,
      isAdmin: false,
    });
  }

  const user = await getUserFromAuthHeader(req.headers.get('authorization'));
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Ensure profile exists even for users created before trigger setup
  let { data: profile } = await admin
    .from('profiles')
    .select('id, email, plan, plan_expires_at, credits, created_at')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    const { data: inserted } = await admin
      .from('profiles')
      .upsert(
        { id: user.id, email: user.email || '', plan: 'free', credits: 0 },
        { onConflict: 'id' }
      )
      .select('id, email, plan, plan_expires_at, credits, created_at')
      .single();
    profile = inserted;
  }

  const { data: recentJobs } = await admin
    .from('conversion_jobs')
    .select('id, file_name, target_version, status, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5);

  return NextResponse.json({
    configured: true,
    profile,
    isAdmin: isAdminEmail(user.email),
    recentJobs: recentJobs || [],
  });
}
