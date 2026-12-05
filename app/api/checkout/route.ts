import { NextRequest, NextResponse } from 'next/server';
import { getUserFromAuthHeader } from '../../../lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { plan, fileId } = await req.json();
    const user = await getUserFromAuthHeader(req.headers.get('authorization'));

    const priceMap: Record<
      string,
      { price: number; credits: number; name: string; desc: string }
    > = {
      pack5: {
        price: 4.9,
        credits: 5,
        name: 'SKP 5-File Credit Pack (Never Expires)',
        desc: '5 SketchUp conversions up to 200 MB each · Credits never expire',
      },
      monthly: {
        price: 9.9,
        credits: 0,
        name: 'SKP Pro Monthly Pass (30 Days Unlimited)',
        desc: 'Unlimited SketchUp conversions for 30 days · Up to 200 MB · Priority queue',
      },
      yearly: {
        price: 24.9,
        credits: 0,
        name: 'SKP Pro Annual Pass (365 Days Unlimited)',
        desc: 'Unlimited SketchUp conversions for 1 full year · Up to 200 MB · VIP priority queue',
      },
    };

    const resolvedPlan = priceMap[plan] ? plan : 'pack5';
    const selected = priceMap[resolvedPlan];
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeKey) {
      return NextResponse.json({
        url: `/?status=paid&plan=${resolvedPlan}&fileId=${fileId || 'demo'}`,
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
              description: selected.desc,
            },
            unit_amount: Math.round(selected.price * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.nextUrl.origin}/?status=success&session_id={CHECKOUT_SESSION_ID}&fileId=${fileId || ''}&plan=${resolvedPlan}`,
      cancel_url: `${req.nextUrl.origin}/?status=cancelled`,
      metadata: {
        fileId: fileId || '',
        plan: resolvedPlan,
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
