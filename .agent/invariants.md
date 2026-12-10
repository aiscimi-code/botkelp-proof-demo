# Invariants

These compile-and-run checks are not enough. Violating these is a defect even if CI is green.

- Compatibility is a registry fact. Do not guess a substitute component version.
- Do not commit secrets. Copy `.env.example` to `.env.local`. Replace required items in `.agent/substitutions.json` before deploy.
- Never put service-role or secret keys in client components or `NEXT_PUBLIC_*` values.
- API mutations that touch user data require an authenticated session.
- Database queries that return user data must be scoped to the current auth subject.
- `nextjs-base@2.1.0` requires nextjs >=16 <17, react >=19 <20.
- `tailwind@2.0.0` requires nextjs >=16 <17, react >=19 <20.
- `supabase-client@2.0.0` requires nextjs >=16 <17, react >=19 <20, supabase_ssr >=0.12 <1.
- `navbar@1.0.0` requires nextjs >=16 <17, react >=19 <20.
- `stripe@1.0.0` requires nextjs >=16 <17, react >=19 <20.
