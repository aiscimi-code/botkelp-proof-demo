/**
 * Creates a Stripe-hosted Checkout Session and returns its URL.
 * Docs: https://docs.stripe.com/checkout/quickstart?client=next
 * Sample family: https://github.com/stripe-samples/accept-a-payment
 * Verified 2026-09-06.
 */
import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { requireEnv } from '@/lib/env';

export async function POST(req: Request) {
  const origin = req.headers.get('origin') ?? requireEnv('NEXT_PUBLIC_SITE_URL');
  const session = await getStripe().checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: requireEnv('STRIPE_PRICE_ID'), quantity: 1 }],
    success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/?checkout=cancelled`,
  });

  return NextResponse.json({ url: session.url });
}
