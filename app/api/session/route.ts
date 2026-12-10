/**
 * Reads back one Checkout Session so the success page can show a real,
 * server-verified payment status instead of trusting the redirect alone.
 */
import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

export async function GET(req: Request) {
  const sessionId = new URL(req.url).searchParams.get('session_id') ?? '';
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return NextResponse.json({ error: 'invalid session id' }, { status: 400 });
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    return NextResponse.json({
      status: session.payment_status,
      amount: session.amount_total,
      currency: session.currency,
      mode: session.livemode ? 'live' : 'test',
    });
  } catch {
    return NextResponse.json({ error: 'session not found' }, { status: 404 });
  }
}
