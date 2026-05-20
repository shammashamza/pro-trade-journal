# Pro Trade Journal

Premium full-stack trading journal for logging trades, reviewing screenshots, measuring edge quality, tracking discipline, and managing account risk.

## What Is Included

- React + Vite frontend with Tailwind CSS and Framer Motion.
- Responsive dashboard, trade log, smart insights, risk tools, visual journal, backtesting lab, goals, alerts, and settings.
- Local-first storage so the app works immediately, with Firebase auth/storage hooks ready for production.
- Express API scaffold with validated trade endpoints and placeholder broker import routes for Deriv and MT4/MT5 bridge integrations.
- CSV import/export, PDF/Excel report utilities, PWA manifest, and offline-ready architecture.
- No-install static preview in `preview/` for environments where `npm` is unavailable.

## Local Development

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

Start the API separately:

```bash
npm run server:dev
```

The API runs on `http://localhost:8787/api`.

## Environment

Copy `.env.example` to `.env.local` and fill in Firebase values when you want real auth and screenshot storage.

```bash
VITE_API_URL=http://localhost:8787/api
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_APP_ID=...
```

## Deployment

Frontend:

```bash
npm run build
```

Deploy `dist/` to Vercel, Netlify, Firebase Hosting, Cloudflare Pages, or any static host.

Backend:

- Deploy `server/index.ts` to Render, Railway, Fly.io, Cloud Run, or a Node-capable VPS.
- Replace the in-memory `Map` with Firestore, PostgreSQL, or Supabase before production.
- Protect API routes with Firebase Admin token verification.

Storage:

- Use Firebase Storage for chart screenshots.
- Store only signed URLs or storage paths in trade records.

Broker imports:

- CSV import works in the frontend today.
- Deriv and MT4/MT5 routes are scaffolded as adapter boundaries. Add token-based sync and broker-side trade export jobs per broker policy.

## Production Notes

- Enforce account-scoped authorization on every server route.
- Validate broker payloads with Zod before persistence.
- Keep risk and analytics calculations deterministic and covered by tests before using the app for funded-account decisions.
- Use server-side report generation for institutional exports with audit metadata.
