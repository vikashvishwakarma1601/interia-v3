# Interia → saas-starter migration

Interia was restructured to the target `src/app` layout in `/Users/vikashvishwakarma/Interia/Interia`. This repo receives that tree via `scripts/merge-interia.mjs` (run **in your terminal** — Cursor agents may lack Desktop read access).

## Phase 1 — Route mapping

| Interia route | Next.js path (`src/app`) |
|---------------|---------------------------|
| `/` | `page.tsx` |
| `/how-it-works` | `how-it-works/page.tsx` |
| `/inspiration` | `inspiration/page.tsx` |
| `/designer` | `designer/page.tsx` |
| `/designer/[id]` | `designer/[id]/page.tsx` |
| `/designer/onboarding` | `designer/onboarding/page.tsx` |
| `/budget-estimator` | `budget-estimator/page.tsx` |
| `/consultation-booking` | `consultation-booking/page.tsx` |
| `/contact-support` | `contact-support/page.tsx` |
| `/privacy-policy` | `privacy-policy/page.tsx` |
| `/terms-of-service` | `terms-of-service/page.tsx` |
| `/auth/*` | `auth/**/page.tsx` (Interia marketing auth) |
| `/homeowner/*` | `homeowner/**` (nested `layout.tsx`) |

**saas-starter (unchanged URLs after `(saas)` group):** `/sign-in`, `/sign-up`, `/pricing`, `/dashboard/*`, `/api/*`.

## Phase 1 — Duplicates (kept both, different content)

- `HomepageJourneySection` vs `how-it-works/JourneySection` — same name, different copy/layout; not merged.
- `homepage/FAQSection` vs `howItWorks/FaqSection` — audience-aware FAQ on How It Works only.

## Phase 1 — Mock inventory (now `src/mocks/`)

- `designers.ts`, `designer-listing.ts`, `inspiration-feed.ts`, `how-it-works.ts`, `consultation-booking.ts`, `budget-estimator-constants.ts`, `homeowner-*.ts` (overview, requirements, messages, saved designers/inspirations, hub headings).

## Run merge

```bash
cd /Users/vikashvishwakarma/Desktop/saas-starter
node scripts/merge-interia.mjs
# optional: INTERIA_ROOT=/path/to/Interia node scripts/merge-interia.mjs
pnpm install
pnpm run build
```

Post-merge: see [scripts/POST-MERGE.md](../scripts/POST-MERGE.md). Layout, middleware (`src/middleware.ts`), SaaS routes, and auth redirect are wired; copy merged `package.json` / `tsconfig` from `scripts/*.merge*` and run `npm run build`.