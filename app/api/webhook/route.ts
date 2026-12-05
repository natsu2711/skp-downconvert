import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '../../../lib/supabase';

const PLAN_CREDITS: Record<string, number> = {
  single: 1,
  pack5: 5,
  monthly: 0,
  lifetime: 0,
};

export async function POST(req: NextRequest) {
  try {
    const payload = await req.text();
    const sig = req.headers.get('stripe-signature');
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret || !sig) {
      return NextResponse.json({ received: true, mode: 'unverified_dev' });
    }

    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    let event;

    try {
      event = stripe.webhooks.constructEvent(payload, sig, webhookSecret);
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return NextResponse.json({ error: 'Webhook Error' }, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const fileId = session.metadata?.fileId || null;
      const plan = session.metadata?.plan || 'single';
      const userId = session.metadata?.userId || null;
      const customerEmail =
        session.customer_details?.email || session.customer_email || null;
      const amountCents = Number(session.amount_total || 0);
      const credits =
        Number(session.metadata?.credits) || PLAN_CREDITS[plan] || 0;

      const admin = getSupabaseAdmin();
      if (admin) {
        // Resolve user by email if guest checked out with an existing account email
        let resolvedUserId: string | null = userId || null;
        if (!resolvedUserId && customerEmail) {
          const { data: matchedProfile } = await admin
            .from('profiles')
            .select('id')
            .eq('email', customerEmail.toLowerCase())
            .maybeSingle();
          if (matchedProfile?.id) {
            resolvedUserId = matchedProfile.id;
          }
        }

        const { error: rpcError } = await admin.rpc('grant_order_credits', {
          p_user_id: resolvedUserId,
          p_email: customerEmail,
          p_stripe_session_id: session.id,
          p_plan: plan,
          p_amount_cents: amountCents,
          p_credits: credits,
          p_file_id: fileId,
        });

        if (rpcError) {
          console.error('grant_order_credits RPC failed:', rpcError);
          return NextResponse.json(
            { error: 'Failed to record order' },
            { status: 500 }
          );
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
