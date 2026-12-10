'use client';

import { useEffect, useState } from 'react';

type SessionInfo = {
  status?: string;
  amount?: number | null;
  currency?: string | null;
  mode?: string;
  error?: string;
};

export function Receipt({ sessionId }: { sessionId: string }) {
  const [info, setInfo] = useState<SessionInfo | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/api/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((data: SessionInfo) => {
        if (alive) setInfo(data);
      })
      .catch(() => {
        if (alive) setInfo({ error: 'Could not read the session.' });
      });
    return () => {
      alive = false;
    };
  }, [sessionId]);

  const paid = info?.status === 'paid';
  const total = info?.amount != null ? (info.amount / 100).toFixed(2) : null;

  return (
    <section className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
        {info == null ? 'Checking payment' : paid ? 'Payment confirmed' : 'Payment pending'}
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-emerald-950">
        {info == null ? 'Asking Stripe…' : paid ? 'The scaffold took a real payment.' : 'Not paid yet.'}
      </h2>
      {total && (
        <p className="mt-1 text-sm text-emerald-900">
          {total} {info?.currency?.toUpperCase()} · {info?.mode} mode
        </p>
      )}
      {info?.error && <p className="mt-1 text-sm text-red-700">{info.error}</p>}
      <p className="mt-3 font-mono text-xs break-all text-emerald-800">{sessionId}</p>
    </section>
  );
}
