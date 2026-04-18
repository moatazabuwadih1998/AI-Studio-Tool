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

### TS•AI Studio (`artifacts/ts-ai-studio`)
- **Type**: React + Vite web app
- **Preview Path**: `/`
- **Port**: 20407
- **Description**: Full AI-powered platform with two main tools:
  - **TextSnap** (حصّاد الكلمات): Arabic/English text analysis, stats, sentiment analysis, text transformations, clipboard AI, history via IndexedDB
  - **Aikonati** (أيقوناتي): Visual identity analyzer - favicon extraction, color palette, brand analysis, OG preview
- **Features**: Dark/Light mode, RTL support, Cairo font, Glassmorphism UI, framer-motion animations, PWA with manifest + service worker
- **Pages**: Home, TextSnap, Aikonati, About, Contact
- **Developer**: Moataz Abu Wadih (معتز الديراوي)

### API Server (`artifacts/api-server`)
- **Type**: Express API
- **Preview Path**: `/api`
- **Port**: 8080

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
