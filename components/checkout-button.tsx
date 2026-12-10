/**
 * Redirects the browser to the Stripe-hosted Checkout page returned by
 * POST /api/checkout.
 * Docs: https://docs.stripe.com/checkout/quickstart?client=next
 * @stripe/stripe-js@9.15.0 — https://www.npmjs.com/package/@stripe/stripe-js
 * Verified 2026-09-06.
 */
'use client';

import { useState } from 'react';

export function CheckoutButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch('/api/checkout', { method: 'POST' });
      const payload = (await response.json()) as { url?: string; message?: string };
      if (payload.url) {
        window.location.assign(payload.url);
        return;
      }
      setError(payload.message ?? 'Could not start checkout.');
    } catch {
      setError('Could not start checkout.');
    }
    setBusy(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => void startCheckout()}
        disabled={busy}
        className="rounded-lg bg-[#1a211c] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2b352a] disabled:hover:bg-[#1a211c]"
      >
        {busy ? 'Opening Stripe…' : 'Checkout with Stripe'}
      </button>
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
