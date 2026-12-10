# AI Project Brief

Not human docs. Read this, then `.agent/manifest.json`. Descend only as far as the change requires.

## Purpose

botkelp-template: framework, styling, database, authentication, navigation, payments, billing scaffold from BotKelp.

## Architecture

UI → API → clients / services → database

## Where things live

- app: `app/layout.tsx` (13 files) — Root layout, home page, and package.json
- ui: `app/globals.css` (5 files) — Global CSS, Tailwind, and UI primitives
- database: `lib/supabase` (3 files) — Database client, schema, and queries
- auth: `lib/supabase` (3 files) — Sessions, sign-in, and protected routes
- navigation: `components` (1 files) — Work related to navigation
- billing: `lib/stripe` (4 files) — Checkout, webhooks, and billing

## Before changing code

1. Read `.agent/architecture.md`
2. Check `.agent/invariants.md` and `.agent/compatibility.json`
3. Locate symbols in `.agent/symbols.json` and files in `.agent/taskmap.json`
4. Open only those source files
5. Run `npm run lint`, `npm test` if present, `npm run build`

## Substitute before deploy

6 required value(s). Read `.agent/substitutions.json` — do not grep the tree.
Copy `.env.example` to `.env.local`. Placeholders already let `npm run build` prerender; they are not production credentials.

## Scaffold

- generated_at: 2026-12-10T20:19:26.645Z
- profile: minimal
- components: nextjs-base@2.1.0, tailwind@2.0.0, supabase-client@2.0.0, navbar@1.0.0, stripe@1.0.0
