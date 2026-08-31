# LadyFirst Frontend

Next.js admin dashboard for the LadyFirst platform.

This project is the internal web frontend used to operate the LadyFirst backend. It connects to the Django API, supports staff login, and exposes admin workflows for products, orders, payments, users, wallets, and logistics.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- ESLint

## Project Purpose

This frontend is an admin/operations interface, not the customer marketplace website.

Main use cases:
- admin login
- product management and upload
- order review
- send-to-us and pickup operations
- wallet and transaction monitoring
- coupon and coupon usage review
- donation, relist, return, and money contract payment workflows

## Project Structure

```text
ladyfirst_frontend/
├── public/
├── src/
│   ├── app/              # App Router pages
│   ├── lib/              # API and auth helpers
│   └── middleware.js     # Route protection middleware
├── package.json
├── next.config.mjs
├── jsconfig.json
└── README.md
```

## Main Routes

Core pages:
- `/login`
- `/`
- `/products`
- `/products/upload`
- `/orders`
- `/users`
- `/wallets`
- `/wallet-transactions`
- `/coupons`
- `/coupon-usages`
- `/donation-payments`
- `/relist-payments`
- `/return-payments`
- `/money-contract-payments`
- `/send-to-us`
- `/send-to-us/packages`
- `/send-to-us/sessions`
- `/pickup-schedules`

Detail pages exist for some modules, including:
- `/products/[id]`
- `/orders/[id]`
- `/wallet-transactions/[id]`
- `/money-contract-payments/[id]`
- `/send-to-us/sessions/[id]`

## Backend Dependency

This frontend depends on the LadyFirst Django backend.

For the complete page-to-API mapping, request/response contracts, workflow rules,
and redevelopment assignment checklist, see:

- [Frontend Redevelopment Handoff](docs/FRONTEND_REDEVELOPMENT_HANDOFF.md)

Expected backend base path:

```text
/api/auth/
```

Important backend URLs:
- API base: `https://x.ladyfirst.me/api/auth`
- admin backend: managed separately in the Django project

## Environment Variables

Expected public environment variable:

```env
NEXT_PUBLIC_API_BASE_URL=https://x.ladyfirst.me/api/auth
```

If `NEXT_PUBLIC_API_BASE_URL` is not set, the frontend falls back to the hardcoded production API base inside `src/lib/api.js`.

## Authentication

This app uses a mixed auth approach:
- JWT tokens are stored in `localStorage`
- backend auth cookies are also used when available
- route protection is handled by `src/middleware.js`

Storage keys:
- `access`
- `refresh`
- `auth_user`

Cookie expected by middleware:
- `ladyfirst_access`

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api/auth
```

### 3. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Build for Production

```bash
npm run build
npm run start
```

## Route Protection Behavior

`src/middleware.js` protects non-public pages.

Behavior:
- `/login` is public
- most app pages require the `ladyfirst_access` cookie
- on local hosts, middleware intentionally skips redirect enforcement and lets the client-side auth flow handle login state

This is important for local development when frontend and backend run on different hosts.

## API Utilities

Main helpers:
- `src/lib/api.js`
- `src/lib/auth.js`

Responsibilities:
- derive the API base URL
- attach `Bearer` tokens from `localStorage`
- include cookies with `credentials: "include"`
- maintain local auth session state

## Code Aliases

Path alias is configured in `jsconfig.json`:

```text
@/* -> ./src/*
```

Example:

```js
import { apiFetch } from "@/lib/api";
```

## Deployment Notes

Before deployment, confirm:
- `NEXT_PUBLIC_API_BASE_URL` points to the correct backend
- backend CORS and cookie settings allow this frontend origin
- auth cookie domain and SameSite settings match the deployment setup
- login flow works across frontend and backend domains

## Important Review Note

The frontend currently depends on a hardcoded production API fallback in `src/lib/api.js`:

```js
const PROD_API_BASE_URL = "https://x.ladyfirst.me/api/auth";
```

For cleaner team ownership, move environment selection fully into:
- `.env.local`
- `.env.production`
- deployment platform environment variables

## Suggested Next Cleanup

Before storing this repo in a boss-owned GitHub account, the next improvements should be:
- add `.env.example`
- remove hardcoded API host fallbacks
- document deployment target and domain mapping
- add loading/error standards across modules
- add automated tests
- add module-level API documentation for each admin screen

## Ownership

Internal admin frontend for the LadyFirst platform.
