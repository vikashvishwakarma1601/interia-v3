# Post-merge steps (run in terminal)

Cursor cannot write some **root** files on Desktop (`middleware.ts`, `package.json`). Finish with:

```bash
cd /Users/vikashvishwakarma/Desktop/saas-starter

# 1. Replace root configs (merged templates in scripts/)
cp scripts/package.merge.json package.json
cp scripts/tsconfig.merge.json tsconfig.json
cp scripts/drizzle.config.merge.ts drizzle.config.ts
cp scripts/next.config.merge.ts next.config.ts

# 2. REQUIRED — only one App Router root (fixes tokens.css / globals.css errors)
rm -rf app
rm -f middleware.ts

# 3. Install + verify
npm install
npm run typecheck
npm run build
```

If `next/image` errors on **images.unsplash.com**, your `next.config.ts` is missing `images.remotePatterns` — run step 1’s `cp scripts/next.config.merge.ts next.config.ts` and restart `npm run dev`.

## Already applied in-repo

- SaaS routes restored under `src/app/(login)`, `(dashboard)`, `api/*`
- Merged `src/app/layout.tsx` (QueryProvider + SWR + Interia fonts/footer)
- `src/middleware.ts` — session refresh + `/dashboard` + `/homeowner` + onboarding guards
- UI shims: `card`, `input`, `dropdown-menu`, `radio-group` for SaaS dashboard
- Sign-in redirects to `?redirect=` paths (e.g. `/homeowner` after login)