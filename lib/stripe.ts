/**
 * Server-only Stripe client.
 * Source: https://github.com/stripe/stripe-node/releases/tag/v22.6.1
 * Docs: https://docs.stripe.com/checkout/quickstart?client=next
 * Verified 2026-09-06. Do not import this file in a Client Component.
 *
 * Lazy on purpose: `next build` evaluates route modules, so constructing the
 * client at import time makes the whole build fail without a secret. The
 * first real request is the right moment to demand configuration.
 */
import Stripe from 'stripe';
import { requireEnv } from '@/lib/env';

let client: Stripe | undefined;

export function getStripe(): Stripe {
  client ??= new Stripe(requireEnv('STRIPE_SECRET_KEY'));
  return client;
}
