# Claude Code — Build Prompt: White Oak Pet Memorials (full site)

> Paste everything below the line into Claude Code from the repo root. It assumes the scaffold in this repo already exists and tells Claude Code to build the complete, production-ready White Oak experience on top of it — without breaking the brand or the two-site architecture.

---

You are building the full **White Oak Pet Memorials** site inside an existing Next.js 16 / React 19 / TypeScript / Tailwind v4 monolith that also serves the static **Kuhlman Mortuary** site. This is a premium, $100k-quality build. It must look and feel that way: quiet, reverent, heirloom-grade. Slow down and make it beautiful.

## 0. Read first (source of truth — do not deviate)

1. `DESIGN_DIRECTION.md` — exact colors, type, spacing, motion, components, and the **hard don'ts**. This is authoritative.
2. `White Oak Brand Kit.dc.html` — the brand applied (cover, certificate, portal, card, voice). Mirror this craft.
3. `CLAUDE.md` — repo conventions.
4. `README.md` — architecture + how to run.
5. Skim `app/globals.css`, `components/`, `lib/`, `middleware.ts` so you build **with** the existing system, not around it.

## 1. Non-negotiable constraints

- **One app, two domains, no monorepo.** Keep hostname routing in `middleware.ts` + `lib/sites.ts`. White Oak lives under `app/white-oak/` (marketing in `(marketing)`, portal in `portal/`). Do not split into separate apps or add a workspace.
- **One Supabase + one Vercel project**, both named **Kuhlman-White Oak**.
- **Brand fidelity is a feature.** Honor every "hard don't" in `DESIGN_DIRECTION.md §10`: no pure black, no large pure-white grounds, gold is an accent only (never body text, never gold-on-gold), Cinzel only for short uppercase labels/numerals, Pinyon only for a pet's name or a single grace line, no "Submit/Sign up/Get started today", no urgency, no emoji, no exclamation marks. Motion is gentle (200–400ms, `cubic-bezier(0.4,0,0.2,1)`, 8–12px fade-up, no bounce); honor `prefers-reduced-motion`.
- **Use the existing tokens + components** (`Button`, `Card`, `SectionHeader`, `Eyebrow`, `Logo`, `Leaf`, `LeafDivider`, `Reveal`, `JourneyTimeline`, `PackageCard`, `MemoriamCard`). Extend them; don't fork them. No new hardcoded hexes that already exist as `--wo-*` tokens.
- **TypeScript strict must pass** (`npm run typecheck`) and **`npm run build` must succeed** after every epic.
- Server Components by default; `"use client"` only where there's real interactivity. Read env at call-time (`lib/env.ts`) — never throw at import; the app must always build with placeholder envs.

## 2. What already exists (build on this)

- Design system + tokens, fonts, core UI + brand components.
- Marketing: homepage, `/packages`, `/arrange` (4-step sales wizard) wired to `POST /api/checkout`.
- Portal: `/portal` (journey dashboard, sample data), `/portal/onboarding` (memorial wizard, stubbed), `/portal/memorial/[slug]` (obituary, sample), `/portal/card` (memoriam card + print).
- API: `/api/checkout`, `/api/webhooks/stripe`.
- Data: `lib/packages.ts`, `lib/sample.ts`, Supabase clients, `supabase/migrations/0001_init.sql` (profiles, orders, pets, journey_events, `pet-photos` bucket, RLS).

Your job is to make all of it **real**: authentication, persistence, payments end-to-end, file uploads, staff operations, transactional email, and the polish that makes it feel like a $100k product.

---

## 3. The build — epics (each must end green: typecheck + build pass, brand intact)

### Epic A — Authentication & the portal gate
- Add Supabase email auth (magic-link / OTP — no passwords; gentlest for grieving users). Routes: `/portal/sign-in`, an `/auth/callback` route handler exchanging the code for a session, and sign-out.
- Protect everything under `app/white-oak/portal/**` (except published obituaries, which are public). Enforce in `middleware.ts` (session already refreshed there) and re-check in server components.
- On first sign-in, ensure a `profiles` row exists (the SQL trigger handles signup; verify for magic-link).
- Voice: "Sign in", "We'll send you a link" — never "Submit"/"Register".
- **Done when:** an unauthenticated visit to `/portal` redirects to sign-in; a magic link returns the user to their portal; published obituaries remain reachable while signed out.

### Epic B — Checkout → order → account → access (end-to-end)
- Replace placeholder pricing in `lib/packages.ts` with confirmed packages, and create Stripe Products/Prices; wire `STRIPE_PRICE_*`. Keep the inline-price fallback for local dev.
- `/api/checkout`: attach `metadata` (package, pet name, owner name) and create/lookup a Stripe Customer by email.
- `/api/webhooks/stripe` (`checkout.session.completed`): upsert the `orders` row (already scaffolded), then create a `pets` row in `received` status linked to the order, send the family their portal magic-link/access email, and seed the first `journey_events` entry. Idempotent on `stripe_session_id`. Make the success page (`/arrange?status=success`) confirm gently and route to `/portal/onboarding`.
- **Done when:** a Stripe test payment produces a paid order + a pet + a journey event + an access email, and the family lands in their portal.

### Epic C — Memorial onboarding (real persistence + uploads)
- Make `components/wizard/MemorialWizard.tsx` persist: upload the photo to the private `pet-photos` bucket (path scoped to `auth.uid()`), then update the family's `pets` row (name, species, dates, description, `obituary_slug`, `photo_path`). Use a Server Action or a route handler; never expose the service role to the client.
- Generate a unique `obituary_slug` (use `slugify`, de-dupe on collision). Let families set `obituary_published` (default private).
- Validate file type/size; show gentle inline errors; handle re-uploads/edits.
- **Done when:** completing the wizard writes a real pet + photo, and the preview reflects stored data on reload.

### Epic D — The portal journey (real status + timeline)
- `/portal` reads the signed-in family's pet(s) via `lib/supabase/server.ts` and renders `JourneyTimeline` from `journey_status`, plus a real `journey_events` timeline (status + note + timestamp). Remove sample data.
- Empty/edge states (no pet yet → invite to onboard; multiple pets → list).
- Subscribe to row changes (Supabase Realtime) so status updates appear without reload — subtly, no jarring motion.
- **Done when:** a staff status change (Epic F) is reflected in the family's portal, live.

### Epic E — Obituary pages + memoriam card (production)
- `app/white-oak/portal/memorial/[slug]/page.tsx`: fetch by `obituary_slug`; render the served photo from storage (signed URL or public render for published). 404 gently for unknown/unpublished slugs. Add per-pet `generateMetadata` + a dynamic **OG image** (`opengraph-image`) in brand style for sharing.
- Decide public visibility: published obituaries are world-readable (RLS already allows it) and excluded from auth gating.
- Memoriam card: generate a downloadable **PDF** (not just `window.print()`) — server-rendered from `MemoriamCard`, brand-accurate, with the pet's real details. A "Download card" action returns the file.
- **Done when:** a published obituary is shareable with correct OG preview, and the card downloads as a polished PDF.

### Epic F — Staff / admin operations
- A protected `app/white-oak/(admin)` area (or `/portal/admin`) for White Oak staff, gated by an `is_staff` flag/`profiles.role` (add via migration). Staff can: list orders, see each pet, **advance the journey** (`received → in_care → complete → ready`) which writes a `journey_events` row + (optional) notifies the family, set pickup/ready details, and toggle obituary publish.
- All writes go through trusted server code (service role or staff-scoped RLS policies). Add policies/migration as needed; keep families unable to see others' data.
- **Done when:** staff can move a pet through all four phases and the family's portal + emails reflect each step.

### Epic G — Transactional email
- Integrate an email provider (Resend recommended) with brand-styled templates: access/welcome, "your companion is in our care", each journey step, "ready for pickup". Plain, tender voice from `DESIGN_DIRECTION.md §2`. Centralize in `lib/email/`.
- **Done when:** the lifecycle emails send on the right events and render on brand.

### Epic H — Kuhlman static site (complete the lead-gen site)
- Build out `/services`, `/about`, `/obituaries` (listing + detail), `/contact` (form → stores a lead + emails staff), and `/blog/[slug]` (MDX or a `posts` table) — Kuhlman currently has only the homepage + blog index.
- Keep it genuinely static/cached (it rarely changes). Reuse the design system but keep Kuhlman's own, more traditional tone. **Note:** Kuhlman branding is a text-wordmark placeholder — leave a clear `TODO` for real assets; do not invent a logo.
- **Done when:** all Kuhlman nav links resolve to real, polished pages and the contact form captures leads.

### Epic I — SEO, performance, accessibility, analytics
- `app/sitemap.ts`, `app/robots.ts` (per-host), canonical URLs, structured metadata, per-host `metadataBase`.
- Accessibility: focus states, semantic landmarks, labelled forms, color-contrast within brand, reduced-motion paths. Target WCAG AA.
- Performance: prefer `next/image` where it helps (note the logos are inline SVG by design), keep client JS minimal, lazy-load below-the-fold. Aim for strong Core Web Vitals.
- Add privacy-respecting analytics (e.g., Vercel Analytics).
- **Done when:** Lighthouse is strong across Performance/Accessibility/Best-Practices/SEO on key pages.

### Epic J — Testing & CI
- Unit tests for `lib/` (sites resolution, packages, slugify, webhook handling). Component tests for the wizards' validation/branching. One E2E happy-path (choose package → checkout test mode → webhook → portal → onboard → publish → card).
- A CI workflow running `typecheck`, `build`, and tests.
- **Done when:** CI is green and the happy path is covered end-to-end.

---

## 4. Working agreement

- Work epic by epic, smallest shippable slices. After each: run `npm run typecheck` and `npm run build`; do a brand pass against `DESIGN_DIRECTION.md`; summarize what changed and what's next.
- Prefer Supabase **migrations** (new files in `supabase/migrations/`) over ad-hoc SQL; regenerate `types/database.ts` (`npm run db:types`) and use the generated types.
- Keep secrets server-side. Never log PII. Webhooks stay idempotent.
- If a product decision is genuinely ambiguous (final package names/prices, pickup logistics, who counts as staff), leave a clearly marked `TODO(white-oak):` and a sensible default — keep momentum.
- Ask before: changing the two-site architecture, adding heavy dependencies, or anything that touches the brand's hard don'ts.

## 5. Definition of done (whole site)

A grieving family can, on `whiteoakpetmemorials.com`: choose a tribute, pay, receive portal access, sign in, share their pet's photo and story, watch the cremation journey progress in real time with gentle email updates, download a memoriam card, and visit a shareable obituary — every screen quiet, warm, and unmistakably White Oak. Staff can move each pet through the journey. `kuhlmanmortuary.com` serves a complete, fast, static lead-gen site from the same app. `typecheck`, `build`, and CI are green.

*Where memory takes root.*
