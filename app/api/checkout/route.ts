import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { plan, fileId } = await req.json();

    const priceMap: Record<string, { price: number; name: string }> = {
      single: { price: 3.9, name: 'Single File Conversion Pass' },
      pack5: { price: 9.9, name: 'Project 5-File Conversion Pack' },
      lifetime: { price: 24.9, name: 'Studio Lifetime Unlimited Pass' },
    };

    const selected = priceMap[plan] || priceMap.single;

    // Check if Stripe Key is configured
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeKey) {
      // In Demo / Pre-key mode, simulate successful checkout session redirect
      return NextResponse.json({
        url: `/?status=paid&plan=${plan}&fileId=${fileId || 'demo'}`,
        demoMode: true,
        message: 'Stripe key not configured. Using development simulator.',
      });
    }

    // Official Stripe Checkout Integration
    const stripe = require('stripe')(stripeKey);
    const session = await stripe.checkout.sessions.create({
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
      success_url: `${req.nextUrl.origin}/?status=success&session_id={CHECKOUT_SESSION_ID}&fileId=${fileId || ''}`,
      cancel_url: `${req.nextUrl.origin}/?status=cancelled`,
      metadata: {
        fileId: fileId || '',
        plan,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to create checkout' },
      { status: 500 }
    );
  }
}
