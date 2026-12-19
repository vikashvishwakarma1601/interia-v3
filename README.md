# Interia

Frontend for Interia, a marketplace that helps people find interior designers and architects.

The app is UI-only: pages, mock data, and client-side interactions. There is no database, API, or payment backend.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks

## Demo flows

- Sign in and create an account from `/auth/login` and `/auth/create-account`. Any valid form values continue in the UI.
- Homeowner and professional dashboards use local mock data under `src/mocks`.
