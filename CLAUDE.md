# Jarvis Ops Center

Read-only operations dashboard for the Jarvis AI-CTO system.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (new-york style, lucide icons)
- **Data Fetching**: TanStack React Query v5 (15s polling)
- **Fonts**: Geist / Geist Mono

## Architecture

- Server-side API proxy: `app/api/projections/[projection]/route.ts` — keeps auth token server-side
- Client fetches via `/api/projections/{name}` with React Query hooks
- 4 domain aggregates: Issue, PullRequest, Execution, Deployment
- Cross-aggregate references resolved on detail pages

## Key Patterns

- All interactive components use `"use client"` directive
- Hooks in `hooks/` wrap React Query with typed fetchers
- Shared components in `components/shared/` (StatusBadge, EmptyState, etc.)
- Constants in `lib/constants.ts` map statuses to colors
- Utils in `lib/utils.ts` for formatting (cost, duration, tokens, relative time)

## Commands

```bash
npm run dev    # Start development server
npm run build  # Production build
npm run lint   # ESLint
```

## Environment Variables

Required in `.env.local`:
- `API_BASE_URL` — REST API base URL
- `API_TENANT_ID` — Tenant ID
- `API_APP_ID` — App ID
- `API_AUTH_TOKEN` — Bearer token (server-side only)
