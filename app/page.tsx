import Link from 'next/link';
import { CheckoutButton } from '@/components/checkout-button';
import { Navbar } from '@/components/navbar';
import { Receipt } from '@/components/receipt';

const COMPONENTS = [
  ['nextjs-base', '2.1.0', 'App Router skeleton, TypeScript, build config'],
  ['tailwind', '2.0.0', 'Design tokens and utility styles'],
  ['navbar', '1.0.0', 'Responsive top navigation'],
  ['supabase-client', '2.0.0', 'Auth clients included, not exercised in this demo'],
  ['stripe', '1.0.0', 'Checkout Session route and signed webhook'],
];

const UTM = 'utm_source=demo&utm_medium=proof&utm_campaign=launch-dec';
const STOREFRONT_SETUP = `https://www.botkelp.com/pay?${UTM}#storefront`;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const params = await searchParams;
  const showReceipt = params.checkout === 'success' && Boolean(params.session_id);

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#1a211c]">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#c9d1c4] bg-white px-3 py-1 text-xs font-medium text-[#3f5a3a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3f5a3a]" />
          Assembled by BotKelp · 5 verified components
        </div>

        <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
          A storefront your agent can actually ship.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4b5548]">
          This demo uses a scaffold from BotKelp&apos;s component registry. We installed it
          from a clean lockfile, deployed it to Vercel, and completed a Stripe test payment.
        </p>
        <Link
          href={STOREFRONT_SETUP}
          className="mt-4 inline-block text-sm font-medium underline underline-offset-4"
        >
          Preview this scaffold’s setup
        </Link>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <section className="rounded-2xl border border-[#d8d5ca] bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6b7565]">
              Demo product
            </p>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-semibold">LaunchKit — Lifetime Access</h2>
              <p className="text-2xl font-semibold">$1.00</p>
            </div>
            <p className="mt-2 text-sm text-[#5b6556]">
              A deliberately small product. The point is not the item; it is that the button
              below creates a real Checkout Session and the success page reads the payment
              back from Stripe on the server.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#3c4638]">
              <li>✓ Stripe-hosted Checkout, no card fields on this site</li>
              <li>✓ Signed webhook endpoint at <code className="text-xs">/api/webhooks/stripe</code></li>
              <li>✓ Payment status re-checked server-side on the success page</li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <CheckoutButton />
              <span className="text-xs text-[#6b7565]">
                Test mode. Card 4242 4242 4242 4242, any future date, any CVC.
              </span>
            </div>
            {params.checkout === 'cancelled' && (
              <p className="mt-4 text-sm text-amber-700">Checkout cancelled. Nothing charged.</p>
            )}
          </section>

          <aside className="rounded-2xl border border-[#d8d5ca] bg-[#1a211c] p-8 text-[#f3f1e8]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a9b5a0]">
              What this proves
            </p>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-[#dfe3d8]">
              <li>
                <strong className="text-white">It builds.</strong> Clean <code>npm install</code>{' '}
                and <code>next build</code> on the generated files.
              </li>
              <li>
                <strong className="text-white">It deploys.</strong> Live on Vercel, not a
                screenshot.
              </li>
              <li>
                <strong className="text-white">It charges.</strong> Test payment completed and
                webhook received with a valid signature.
              </li>
            </ul>
            <p className="mt-6 text-xs text-[#9caa93]">Verified 10 December 2026.</p>
          </aside>
        </div>

        {showReceipt && params.session_id && (
          <div className="mt-8">
            <Receipt sessionId={params.session_id} />
          </div>
        )}

        <section id="components" className="mt-16">
          <h2 className="text-xl font-semibold">What BotKelp generated</h2>
          <p className="mt-2 max-w-2xl text-sm text-[#5b6556]">
            Each component ships with its source links and a build check. This demo adds only
            the product copy, a receipt view, and a lazy Stripe client.
          </p>
          <div className="mt-5 overflow-hidden rounded-xl border border-[#d8d5ca] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#efede4] text-xs uppercase tracking-wider text-[#5b6556]">
                <tr>
                  <th className="px-4 py-3 font-medium">Component</th>
                  <th className="px-4 py-3 font-medium">Version</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody>
                {COMPONENTS.map(([name, version, role]) => (
                  <tr key={name} className="border-t border-[#e7e3d8]">
                    <td className="px-4 py-3 font-mono text-xs">{name}</td>
                    <td className="px-4 py-3 text-[#5b6556]">{version}</td>
                    <td className="px-4 py-3 text-[#3c4638]">{role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="get-scaffold" className="mt-14 scroll-mt-24 rounded-2xl border border-[#c9d1c4] bg-[#eef1e8] p-8">
          <h2 className="text-xl font-semibold">Build your own storefront</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#3c4638]">
            Preview the five components and copy the setup plan for your coding agent for free.
            Get your first scaffold free with an account, or pay 0.50 USDC on Base without an
            account when your build passes.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={STOREFRONT_SETUP}
              className="rounded-lg bg-[#1a211c] px-4 py-2 text-sm font-medium text-white"
            >
              Open the free setup plan
            </Link>
            <Link
              href={`https://www.botkelp.com/mcp-docs?${UTM}`}
              className="rounded-lg border border-[#1a211c] px-4 py-2 text-sm font-medium"
            >
              Agent connection guide
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d8d5ca] px-6 py-8 text-center text-xs text-[#6b7565]">
        Demo scaffold generated by{' '}
        <Link href={`https://www.botkelp.com/?${UTM}`} className="underline">
          BotKelp
        </Link>
        . Components verified against official docs, not written from memory. Test-mode
        payments only.
      </footer>
    </div>
  );
}
