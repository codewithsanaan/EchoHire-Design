# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **echohire** (`/`) — Multi-page AI career platform built with full Replit Auth, DB, and API.
  - Public: `/` (landing — hero + features + pricing + purchase flow), `/login` (Replit OIDC auth)
  - App (post-login): `/dashboard`, `/interview`, `/linkedin`, `/resume`, `/jobs`, `/notifications`, `/settings` — all sharing `AppLayout` (sidebar + topbar with live notification badge, user avatar, logout)
  - Features: Kanban job tracker (CRUD via API), typewriter AI interview responses with thinking animation + auto-scroll, notification list with mark-read, settings page (profile / notifications / plan / security tabs)
  - Stack: React + Vite + Tailwind v4 + wouter + Framer Motion + Recharts + shadcn/ui.
  - Auth: Replit OIDC (`/api/login` → `/api/callback`), `useAuth()` from `@workspace/replit-auth-web`, `requireAuth` middleware on all protected routes.
  - DB: PostgreSQL via Drizzle ORM — `sessions`, `users`, `job_applications`, `interview_sessions`, `notifications` tables. Schema in `lib/db/src/schema/`.
  - Color palette (strict): `#F7FBFC` background, `#D6E6F2` light surface, `#B9D7EA` accent, `#769FCD` primary, `#5e87b8` primary-hover, `#2c4a6b`/`#3a5a7d` deep navy (video panel only). Theme tokens live in `src/index.css`.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
