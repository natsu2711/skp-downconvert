import { NextRequest, NextResponse } from 'next/server';
import { getUserFromAuthHeader } from '../../../lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { plan, fileId } = await req.json();
    const user = await getUserFromAuthHeader(req.headers.get('authorization'));

    const priceMap: Record<
      string,
      { price: number; credits: number; name: string }
    > = {
      single: { price: 3.9, credits: 1, name: 'Single File Conversion Pass' },
      pack5: {
        price: 9.9,
        credits: 5,
        name: 'Project 5-File Conversion Pack',
      },
      lifetime: {
        price: 24.9,
        credits: 0,
        name: 'Studio Lifetime Unlimited Pass',
      },
    };

    const selected = priceMap[plan] || priceMap.single;
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeKey) {
      return NextResponse.json({
        url: `/?status=paid&plan=${plan}&fileId=${fileId || 'demo'}`,
        demoMode: true,
        message: 'Stripe key not configured. Using development simulator.',
      });
    }

    const stripe = require('stripe')(stripeKey);
    const sessionParams: Record<string, any> = {
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: selected.name,
              description: 'Instant SketchUp File Downconvert Service',
            },
            unit_amount: Math.round(selected.price * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.nextUrl.origin}/?status=success&session_id={CHECKOUT_SESSION_ID}&fileId=${fileId || ''}&plan=${plan}`,
      cancel_url: `${req.nextUrl.origin}/?status=cancelled`,
      metadata: {
        fileId: fileId || '',
        plan,
        credits: String(selected.credits),
        userId: user?.id || '',
      },
    };

    if (user?.email) {
      sessionParams.customer_email = user.email;
    }

    const session = await stripe.checkout.sessions.create(sessionParams);
    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to create checkout' },
      { status: 500 }
    );
  }
}
