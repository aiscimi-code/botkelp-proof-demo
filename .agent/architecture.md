# botkelp-template

UI → API → services / clients → database. Read this, then `.agent/invariants.md`, then only the files a task lists.

## Components

- **nextjs-base@2.1.0** — Minimal Next.js 16 App Router project: package.json, tsconfig, root layout and home page. Marks CSS as the only sideEffects. Every other component requires this one, directly or transitively.
  - provides: framework
- **tailwind@2.0.0** — Adds Tailwind CSS v4 (CSS-first config, no tailwind.config.ts) and replaces app/globals.css with the Tailwind import + theme tokens.
  - provides: styling
- **supabase-client@2.0.0** — Adds browser/server Supabase clients (@supabase/ssr) and wraps the root layout in a SupabaseProvider via AST injection.
  - provides: database, authentication
- **navbar@1.0.0** — A responsive top navigation bar component, styled with Tailwind. Not auto-wired into layout.tsx — import it where needed, e.g. `import { Navbar } from '@/components/navbar'`.
  - provides: navigation
- **stripe@1.0.0** — Stripe-hosted Checkout Session plus a signed webhook Route Handler for Next.js App Router. Packages pinned to stripe@22.6.1 and @stripe/stripe-js@9.15.0 (verified 2026-09-06).
  - provides: payments, billing

## Where things live

- **app**: `app/layout.tsx` — Root layout, home page, and package.json
- **ui**: `app/globals.css` — Global CSS, Tailwind, and UI primitives
- **database**: `lib/supabase` — Database client, schema, and queries
- **auth**: `lib/supabase` — Sessions, sign-in, and protected routes
- **navigation**: `components` — Work related to navigation
- **billing**: `lib/stripe` — Checkout, webhooks, and billing

## Environment (names only)

- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `STRIPE_PRICE_ID`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
