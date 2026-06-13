# CLAUDE.md — Kuhlman–White Oak

> **This is Next.js 16, not the version most models were trained on.** Before touching any route file, internalize: `params`/`searchParams` are async (await them), `headers()`/`cookies()` are async, hostname routing lives in **`proxy.ts`** (there is no `middleware.ts`), Turbopack is the default builder, and `next.config.ts` no longer accepts an `eslint` key. When unsure about a Next 16 API, check the installed types/docs under `node_modules/next` or nextjs.org/docs — do not guess from memory.

## The bigger picture (one paragraph)

White Oak Pet Memorials is a premium, founder-led pet cremation and memorial business. This repo is **one** Next.js 16 + Supabase application that serves **two** domains from **one** Vercel project with **no monorepo**: **White Oak** (`whiteoakpetmemorials.com`) — which sells three cremation packages through a high-touch sales wizard, takes payment via Stripe, then onboards each family into a private memorial portal (share a photo and a few words, follow the cremation journey, download a memoriam card, visit an obituary) — and **Kuhlman Mortuary** (`kuhlmanmortuary.com`) — a relatively static, lead-generation funeral-home site with a journal. Both sites share one repo, one design system, one Supabase project, and one deploy; `proxy.ts` routes by hostname. Everything here should feel heirloom-grade: quiet, reverent, unhurried — closer to a handwritten condolence note than to software.

## How we work — Cowork plans, Claude Code builds

This project runs on a deliberate division of labor between **Cowork** (the assistant in the Claude desktop app, with a connected, omniscient view of the repo, Supabase, Vercel, and GitHub) and **Claude Code** (CC, the in-terminal builder).

1. **Plan (Cowork).** Skylar asks Cowork to plan a session/build. Cowork uses its full-project view to set scope, sequence, and risks.
2. **Prompt (Cowork).** Cowork writes the build prompt for CC at `CLAUDE_CODE_BUILD_PROMPT.md`. It may embed real migrations (or example migrations) and crucial example code directly in the prompt, so CC starts from concrete, correct anchors rather than inventing them.
3. **Gap-check (CC).** Skylar hands the prompt to CC. CC runs its **own** gap-analysis / planning pass against the prompt before writing a line.
4. **Build (CC).** CC builds.
5. **Document (Cowork).** Skylar asks Cowork to scan the finished build and produce two things — the **help center** (public "how to use this", which Cowork may build directly into the app) and the **technical docs** (internal) — and to update `BUILD_LOG.md`.

**The standing rule for Cowork (this assistant):**

> **Cowork does not write feature/product build code unless Skylar explicitly asks.** Cowork's default lanes are: plan sessions, write CC build prompts, maintain the build log, and write/refresh the help center + technical docs (Cowork *may* build documentation directly into the repo). When in doubt, plan and document — do not build.

## Required reading (in order, before writing any code)

1. **This file (`CLAUDE.md`)** — the Next 16 warning above, the workflow, and the principles below.
2. **`DESIGN_DIRECTION.md`** — the canonical brand spec: exact colors, type, spacing, motion, components, and the hard don'ts. Every instruction is binding.
3. **`White Oak Brand Kit.dc.html`** — the brand applied (cover, certificate, portal, card, voice). Mirror this craft.
4. **`CLAUDE_CODE_BUILD_PROMPT.md`** — the current build prompt / plan for the next CC session. Superseded prompts live in `archive/`.
5. **`BUILD_LOG.md`** — read the top before starting any task, so you know what exists and how it's wired.
6. **`README.md`** — architecture and how to run.

## Principles that override defaults

- **Beauty wins ties.** This is a $100k, heirloom-grade build. If it wouldn't ship from a brand people trust with their grief, redo it. Honor `DESIGN_DIRECTION.md` to the letter.
- **Grief-first, phone-first.** A grieving person, on their phone, at the worst moment of their month, must succeed on every critical flow without thinking. Design and test the small screen first.
- **The voice is sacred.** Tender, plain, unhurried. No urgency, no "Submit / Sign up / Get started today," no emoji, no exclamation marks (`DESIGN_DIRECTION.md §2, §10`). This applies to every string: buttons, empty states, errors, emails, microcopy.
- **Server Components by default.** `'use client'` only when genuinely required (wizards, print, file pickers).
- **Every Server Action validates with Zod, server-side.** Every one — not just the client form.
- **RLS is not optional.** Every table has Row Level Security enabled before its migration is committed, and the policy is proven by an attempted-unauthorized-read/write test. Baseline: `supabase/migrations/0001_init.sql`.
- **Every meaningful state change writes to `audit_log`.** Orders, payments, journey transitions, publishes. If you can't find where the audit call goes, you don't yet understand the state change. (Add the `audit_log` table in an early migration if it doesn't exist.)
- **Money and PII get extra care.** Stripe is the source of truth for payment — never trust client-supplied amounts. Never log a family's personal data or a pet-photo path. Webhooks stay idempotent; the service-role key never reaches the browser.
- **No new dependency without a one-line justification** in the build-log entry that introduces it.
- **Never duplicate a primitive.** If it exists in `components/ui/*` or `components/brand/*`, extend it. If extending would break another surface, fork with a clear name and log it.
- **Ask before inventing schema, prices, or packages.** Package names/prices live in `lib/packages.ts` and are owner-confirmed; tables live in `supabase/migrations/`. If something isn't specified, propose it in the build log before writing it.
- **The architecture is fixed:** one app, two domains, hostname routing in `proxy.ts`. Do not split into separate apps or add a monorepo without explicit approval.

## Build log — the system that keeps every session intelligent

`BUILD_LOG.md` at the repo root is the **pristine, grep-friendly index** of everything that has been built. It is not prose documentation; it is the map that lets any future Cowork or CC session orient in under a minute without re-reading the world. One or two sentences per entry, plus file/line anchors and unique grep tokens. **It must stay pristine.**

### When to append

Append an entry when you:

- Add a route under `app/white-oak/**` or `app/kuhlman/**`.
- Add a Server Action, API route, webhook, cron, matcher, or email template.
- Create or materially change a Supabase migration.
- Add a shared primitive, helper, or lib module.
- Wire a third-party integration (Stripe, Resend, storage, analytics).
- Deviate from the build prompt or `DESIGN_DIRECTION.md` — explain why in one sentence and link the section.

Do **not** append for routine refactors, typo fixes, lint cleanups, or anything fully derivable from `git log`.

### Entry format (copy this exactly)

```md
### <YYYY-MM-DD> — <short title>
- **What:** <one sentence describing the unit of functionality>
- **Why:** <one sentence — usually a spec reference>
- **Where:** `path/to/file.ts:LINE` · `path/to/other.tsx:LINE` · `supabase/migrations/00NN_*.sql`
- **How to extend:** <one sentence — e.g. "add a package? edit lib/packages.ts:12 and the Stripe price env">
- **Grep anchors:** `@anchor: wo.<area>.<unit>`, `SEARCH_TOKEN` <-- unique strings placed in source so a future session finds this in one ripgrep>
- **Spec ref:** `CLAUDE_CODE_BUILD_PROMPT.md §<epic>` or `DESIGN_DIRECTION.md §<n>`
```

### Grep anchors — non-negotiable

Every non-trivial function, action, component, and migration carries a short, unique, searchable tag comment above its declaration:

```
// @anchor: <site>.<area>.<unit>
```

`<site>` is **`wo`** (White Oak), **`kuhlman`**, or **`core`** (shared: routing, design system, supabase, stripe, audit). Examples: `// @anchor: wo.arrange.checkout`, `// @anchor: wo.portal.journey`, `// @anchor: wo.memorial.upload`, `// @anchor: core.routing.host-resolve`, `// @anchor: core.stripe.webhook`. These are the search keys that make the log useful. Keep anchors stable across refactors; rename only with a build-log entry.

### Rules for using the log

1. **Read first.** Every task starts by reading the top of `BUILD_LOG.md` and running `rg "@anchor: <site>.<area>"` on whatever you're about to touch.
2. **Never trust the log alone.** Confirm `file:line` anchors still exist before acting; fix stale anchors in the same commit.
3. **One entry per logical unit.** A migration + its RLS + its helpers is one entry. A page + its action + its Zod schema is one entry.
4. **Keep it under ~150 active lines.** Archive the oldest third to `archive/BUILD_LOG_ARCHIVE.md` when it grows past that — anchors still live in source.
5. **Deviations and open questions are first-class.** Use `### DEVIATION` and `### OPEN QUESTION` entries; never silently diverge.

## Documentation — help center vs technical docs

Two distinct bodies of docs, written by Cowork after each build:

- **Help center → `help-center/`** — public, build-wide "how to use this" content for families and staff, in plain brand voice. Cowork may build this directly into the app as a `/help` surface. **This is the only doc set that may be public.**
- **Technical docs → `technical-docs/`** — internal engineering/ops documentation (architecture, data model, runbooks, integration setup, env). Never exposed publicly.
- **Governance docs at root** — `README.md`, `CLAUDE.md`, `DESIGN_DIRECTION.md`, `CLAUDE_CODE_BUILD_PROMPT.md`, `BUILD_LOG.md`. Keep top-level docs at the root. Superseded build prompts move to `archive/`.

## Where things live (fast map)

- **Hostname routing:** `proxy.ts`, `lib/sites.ts` (`@anchor: core.routing`).
- **White Oak marketing:** `app/white-oak/(marketing)/*` (header/footer chrome here).
- **White Oak portal:** `app/white-oak/portal/*` (its own chrome).
- **Kuhlman site:** `app/kuhlman/*`.
- **Shared UI primitives:** `components/ui/*`; brand assets `components/brand/*`.
- **Site-specific UI:** `components/white-oak/*`, `components/kuhlman/*`, `components/portal/*`, `components/wizard/*`.
- **Design tokens:** `app/globals.css` (Tailwind v4 `@theme`).
- **Packages config:** `lib/packages.ts` (owner-confirmed names/prices).
- **Supabase clients:** `lib/supabase/{client,server,middleware}.ts` (`server.ts` also exports `createAdminClient()` — service role, server-only).
- **Stripe:** `lib/stripe/server.ts`, `app/api/checkout/route.ts`, `app/api/webhooks/stripe/route.ts`.
- **Database migrations:** `supabase/migrations/NNNN_*.sql` — numbered, never edited after merge.
- **Generated types:** `types/database.ts` — **do not hand-edit.** Regenerate after every migration via `npm run db:types` (or the Supabase MCP `generate_typescript_types` tool).
- **Help center / technical docs / build log:** `help-center/`, `technical-docs/`, `BUILD_LOG.md`.

## When you are uncertain

- Stop. Re-read the relevant `DESIGN_DIRECTION.md` or `CLAUDE_CODE_BUILD_PROMPT.md` section.
- If still ambiguous, write an `### OPEN QUESTION` entry in `BUILD_LOG.md` and keep moving on unblocked work.
- Never silently improvise schema, prices, packages, permissions, or money/PII flows.

## Brand rules (hard don'ts — from `DESIGN_DIRECTION.md §10`)

- No pure black (`#000`) or large pure-white grounds — warm charcoals + creams only.
- Gold (`--wo-gold`) is an accent: never body text, never gold-on-gold.
- Fonts: **Cormorant Garamond** display, **Cinzel** for short UPPERCASE labels/numerals only, **Hanken Grotesk** body/UI, **Pinyon Script** for a pet's name or one grace line only.
- Voice: tender, plain, unhurried. No "Submit / Sign up / Get started today", no urgency, no emoji, no exclamation marks.
- Motion: gentle, 200–400ms, `cubic-bezier(0.4,0,0.2,1)`, 8–12px fade-up, no bounce/spring. Honor `prefers-reduced-motion`.
- Use brand tokens via Tailwind utilities (`bg-wo-charcoal`, `text-wo-gold`, `font-display`) and the helpers in `components/`. Don't hardcode hexes that exist as tokens.

## Stack & commands

Next.js 16 App Router · React 19 · TypeScript (strict) · Tailwind v4 · Supabase (`@supabase/ssr`) · Stripe · Motion (`motion/react`).

`npm run dev` · `npm run build` · `npm run typecheck` · `npm run db:types`
