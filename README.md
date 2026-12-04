# Service Monitor

A small Next.js (App Router, TypeScript, Tailwind CSS) dashboard that monitors
local services using a mock backend.

## How to run

1. Install dependencies: `npm install`
2. Start the mock backend (terminal 1): `node mock-backend.js`
3. Start the app (terminal 2): `npm run dev`
4. Open http://localhost:3000/dashboard

Production check: `npm run build` then `npm run start`

## Dev vs production fetch caching

`next dev` renders pages on every request, so fetched data always looks
fresh. `next build` + `next start` is optimized for production: if a page
does not use anything request-specific, Next.js can pre-render it once at
build time and reuse that output, so the data and `serverTimestamp` would
stay frozen. To avoid that, the fetches use `cache: "no-store"`, which makes
the route dynamic so data is fetched on every request.

## Features

- Shared dashboard layout with navigation and a `/api/health` route handler
- Server Component fetch showing a fresh `serverTimestamp`
- `loading.tsx` skeleton and `error.tsx` with a Try Again button
- Add-service form using a Server Action and a "Saving..." submit button
- Service details page at `/dashboard/[id]` with a custom `not-found.tsx`