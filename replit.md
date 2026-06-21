# DeNovo Estate Planning — Landing Pages

A set of 7 SEO/LLM-optimized landing pages for DeNovo, one per behavioral-intent search campaign (New Parent, Newly Married, Home Purchase, Death/Illness, Business Owner, DIY Switcher, Retirement). All pages share one template driven by per-page content data, so copy is easy to edit and template changes apply everywhere.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- All landing-page work is in `artifacts/denovo-landing` (Vite + React + wouter, light-mode only).
- `src/data/intents.ts` — per-page content (hero, why, quote, faq, final CTA, SEO). All section fields are required. Source of truth for copy. Edit here to change page text.
- `src/data/shared.ts` — template content identical across all pages (how-it-works, what-you-get, attorney quote, attorney video).
- `src/components/site/` — template sections, nav, footer, CTA buttons.
- `src/pages/LandingPage.tsx` — composes the template from one `IntentPage`.
- `src/hooks/useSeo.ts` — sets document title/meta/canonical + JSON-LD (WebPage + FAQPage) at runtime.
- Brand theme tokens are in `src/index.css` `:root` (navy/gold/cream palette).

## Architecture decisions

- One template, data-driven: every page renders from a single `IntentPage` object so template edits apply universally and copy edits stay in `intents.ts`.
- **Structure rule — all pages share the same blocks in the same order.** Every page renders the identical block sequence: IntentNav → Hero → WhyThisMatters → AttorneyQuote → AttorneyVideo → HowItWorks → WhatYouGet → Faq → FinalCtaSection. This is enforced two ways: (1) every per-page section field on the `IntentPage` interface is **required** (`hero`, `why`, `quote`, `faq`, `finalCta` — never optional), and (2) `LandingPage.tsx` renders every section **unconditionally** (no `{intent.x && ...}` guards). Do not add optional section fields or conditional section renders — pages may differ only in content, never in structure. Pages without final copy use the `placeholderWhy()` / `placeholderFaq()` helpers so the block still renders.
- Client-side SPA (no SSR). Static SEO meta lives in `index.html`; per-route meta + JSON-LD is injected at runtime by `useSeo`.
- Routing: `/` and `/estate-planning-new-parents` both render page 1; each campaign has its own slug route.

## Product

7 behavioral-intent estate-planning landing pages with two CTAs ("Start my plan" + "Book a free consultation"), an intent tab nav, and shared trust sections. All pages share the same block structure (see Architecture decisions). Page 1 (New Parent) has full copy incl. 6 FAQs; pages 2-7 have full hero/quote copy plus placeholder `why`/`faq` blocks awaiting final copy.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
