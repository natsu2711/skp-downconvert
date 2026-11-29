import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.text();
    const sig = req.headers.get('stripe-signature');
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret || !sig) {
      // Allow testing webhook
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

    // Handle payment completion
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const fileId = session.metadata?.fileId;
      const plan = session.metadata?.plan;

      console.log(`Payment confirmed for fileId: ${fileId}, plan: ${plan}`);
      // Record purchase in DB or session store
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
