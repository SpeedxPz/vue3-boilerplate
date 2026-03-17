# Project Overview

This is **ical-frontend** — a Vue 3 SPA for managing iCal calendars, events, and subscriptions.
The backend is a Go/Fiber REST API in the difference project

## Runtime & tooling
- **Bun** is the runtime and package manager. Always use `bun` / `bun run`, never `npm` or `yarn`.
- **Vite 5** is the build tool. Dev server runs on `http://localhost:5173`.
- **TypeScript** is required. Never write plain `.js` files in `src/`.

## Key commands
```bash
bun run dev          # dev server
bun run build        # type-check + production build
bun run lint         # ESLint auto-fix
bun run format       # Prettier write
bun run type-check   # vue-tsc --noEmit
bun run test         # Vitest watch
bun run test:run     # Vitest single run (CI)
```
