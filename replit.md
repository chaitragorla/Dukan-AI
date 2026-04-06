# DukanAI Workspace

## Overview

pnpm workspace monorepo using TypeScript. DukanAI is a voice-first AI assistant for Indian kirana (grocery) store owners.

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
- **Frontend**: React 18 + Vite + React Router DOM v6 + Framer Motion + Recharts + Tailwind CSS + Lucide React

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Artifacts

- **DukanAI** (`artifacts/dukanai`) — main React+Vite web app at `/`
- **API Server** (`artifacts/api-server`) — Express backend at `/api`

## DukanAI Pages

- `/` — Landing page (public, no sidebar)
- `/dashboard` — Main dashboard with stats, charts, udhaar
- `/voice` — Voice entry (4-state: idle/recording/processing/success)
- `/alerts` — Mandi prices + demand forecast
- `/scanner` — Supplier bill scanner (4-state flow)
- `/impact` — Impact metrics and savings chart

## Design System

- Primary: #1E1B4B (deep indigo), Primary mid: #3730A3
- Success: #10B981, Warning: #F59E0B, Danger: #EF4444
- Font: Inter (via Google Fonts in index.html)
- Cards: white bg, 1px #E5E7EB border, 16px radius, 20px padding
- Mobile-first: sidebar (desktop ≥768px) / bottom nav (mobile <768px)

## Database Schema

- `voice_entries` — tracks all voice-logged sales (item, qty, unit, price, total, createdAt)

## API Endpoints

- `GET /api/dashboard-stats` — dashboard summary with top selling + recent activity
- `GET /api/recent-activity` — last 10 voice entries as activity
- `POST /api/voice-log` — log a voice transcript as a sale
- `GET /api/voice-entries` — all voice entries
- `DELETE /api/voice-entries/:id` — delete a voice entry
- `GET /api/mandi-prices` — 5 commodities with sparkline data
- `GET /api/demand-forecast` — 3 demand alerts (festival/weather/trend)
- `POST /api/scan-bill` — simulate bill OCR, returns line items
- `GET /api/udhaar` — udhaar ledger (3 simulated entries)
- `POST /api/send-reminder` — send WhatsApp reminder (simulated)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
