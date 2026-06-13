# Kuhlman–White Oak

Two sites, **one Next.js app**, one Supabase project, one Vercel project — no monorepo.

| Site | Domain | Purpose |
|------|--------|---------|
| **White Oak Pet Memorials** | `whiteoakpetmemorials.com` | Sells 3 pet-cremation packages, then onboards families through a private memorial portal. |
| **Kuhlman Mortuary** | `kuhlmanmortuary.com` | Static, lead-generation funeral-home site (relatively unchanging + a journal). |

A single `middleware.ts` resolves the request host and rewrites to the matching route tree (`/white-oak` or `/kuhlman`). The path prefix is hidden from the URL.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Supabase (auth + Postgres + storage) · Stripe · Motion.

## Getting started

```bash
npm install
# .env.local already exists with safe placeholders so the app boots
npm run dev
```

- White Oak → http://localhost:3000
- Kuhlman → http://kuhlman.localhost:3000  (modern browsers resolve `*.localhost` automatically)

## Environment

Copy `.env.example` → `.env.local` and fill in real values from the **Kuhlman-White Oak** Supabase + Stripe accounts. The app builds and runs with placeholders; secrets are only required where actually used (Stripe checkout, webhooks, authed portal reads).

## Scripts

| Script | What |
|--------|------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:types` | Generate `types/database.ts` from the linked Supabase project |

## Architecture notes

- **Hostname routing** — `lib/sites.ts` maps domains → site keys; `middleware.ts` rewrites. To add/relabel a domain, edit `lib/sites.ts` (and the `NEXT_PUBLIC_*_DOMAIN` envs).
- **Brand system** — tokens live in `app/globals.css` (`@theme`), surfaced as Tailwind utilities (`bg-wo-charcoal`, `text-wo-gold`, `font-display`, …). Fonts are wired with `next/font` in `app/layout.tsx`. Source of truth: `DESIGN_DIRECTION.md` + `White Oak Brand Kit.dc.html`.
- **Logos** — `public/Logos/*` (full, horizontal, oak mark, leaf — charcoal/cream/recolorable). Use the `<Logo>` / `<Leaf>` components.

## Database

`supabase/migrations/0001_init.sql` — `profiles`, `orders`, `pets`, `journey_events`, plus the private `pet-photos` storage bucket. **RLS is on for every table.** Apply it with the Supabase CLI (`supabase db push`) or paste into the SQL editor. Webhooks/staff write with the service-role key (bypasses RLS).

## Payments

The 3 packages are defined in `lib/packages.ts` (⚠️ placeholder names/prices). `POST /api/checkout` creates a Stripe Checkout Session (falls back to inline price data until real Stripe Prices exist). `POST /api/webhooks/stripe` verifies the signature and records paid orders. Create Products/Prices in Stripe and set `STRIPE_PRICE_RESTING|KEEPSAKE|HEIRLOOM`.

## Project structure

```
app/
  layout.tsx                 root shell (fonts, metadata, globals.css)
  globals.css                White Oak design tokens (Tailwind v4 @theme)
  not-found.tsx
  white-oak/
    layout.tsx               pass-through
    (marketing)/             site chrome (Header + Footer)
      page.tsx               homepage
      packages/page.tsx
      arrange/page.tsx       sales wizard
    portal/                  portal chrome
      page.tsx               journey dashboard
      onboarding/page.tsx    memorial wizard
      memorial/[slug]/page.tsx   obituary
      card/page.tsx          memoriam card + print
  kuhlman/                   static lead-gen site + /blog
  api/
    checkout/route.ts
    webhooks/stripe/route.ts
components/   brand/ ui/ white-oak/ kuhlman/ portal/ wizard/
lib/          sites, packages, utils, env, supabase/*, stripe/*
supabase/migrations/0001_init.sql
types/database.ts
middleware.ts
CLAUDE_CODE_BUILD_PROMPT.md   ← prompt to build the full site
```

## Deploy

Vercel project **Kuhlman-White Oak**: add both production domains, set all env vars. Point the Stripe webhook at `https://whiteoakpetmemorials.com/api/webhooks/stripe`. Apply the Supabase migration to the **Kuhlman-White Oak** project.

## Known placeholders (replace before launch)

- Package names / prices / inclusions — `lib/packages.ts`
- Stripe Price IDs — env
- Portal currently renders **sample data** (`lib/sample.ts`); wire real Supabase queries + auth
- Kuhlman branding is a **text wordmark placeholder** pending real assets
- Memorial onboarding upload + save is **stubbed**

See `CLAUDE_CODE_BUILD_PROMPT.md` for the full build-out plan.
