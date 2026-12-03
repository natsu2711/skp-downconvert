import { NextRequest, NextResponse } from 'next/server';
import {
  getSupabaseAdmin,
  getUserFromAuthHeader,
} from '../../../../lib/supabase';

export async function POST(req: NextRequest) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: 'Supabase is not configured on the server.' },
      { status: 503 }
    );
  }

  const user = await getUserFromAuthHeader(req.headers.get('authorization'));
  if (!user) {
    return NextResponse.json(
      { error: 'Please sign in to use your credits.' },
      { status: 401 }
    );
  }

  const { data, error } = await admin.rpc('consume_conversion_credit', {
    p_user_id: user.id,
  });

  if (error) {
    console.error('consume_conversion_credit error:', error);
    return NextResponse.json(
      { error: 'Unable to deduct credit right now.' },
      { status: 500 }
    );
  }

  const row = Array.isArray(data) ? data[0] : data;
  if (!row || !row.allowed) {
    return NextResponse.json(
      {
        allowed: false,
        remainingCredits: row?.remaining_credits ?? 0,
        plan: row?.current_plan ?? 'free',
        error: 'Insufficient credits. Choose a pack below to unlock instant download.',
      },
      { status: 402 }
    );
  }

  return NextResponse.json({
    allowed: true,
    remainingCredits: row.remaining_credits,
    plan: row.current_plan,
  });
}
