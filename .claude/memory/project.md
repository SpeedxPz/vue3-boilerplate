# iCal Frontend — Project Memory

## Overview

Vue 3 SPA frontend for the iCal microservice ecosystem.
Located at: `/root/workspace/code/bridge/ical-frontend`
Backend API: Go/Fiber service (companion `ical` module), default port 8080.

## Stack (confirmed)

- Vue 3.4 with Composition API (`<script setup lang="ts">`)
- Vite 5 build tool
- TypeScript 5.4
- Pinia 2 (setup-function syntax stores)
- Vue Router 4 (lazy-loaded routes, `createWebHistory`)
- Tailwind CSS 3 (utility-first, `@layer components` for global classes)
- date-fns 3 (date manipulation — critical for iCal)
- Native fetch HTTP client (wrapped in `src/services/http.ts`)
- Bun as runtime and package manager
- ESLint 8 + Prettier 3 for code quality

## Key architectural decisions

1. HTTP client: native `fetch` wrapped in a typed `http` service — NOT axios/ofetch.
   Rationale: zero dependency, browser-native, Bun supports it natively.

2. No auto-imports plugin: explicit imports are required throughout.
   Rationale: clarity and IDE traceability over convenience.

3. date-fns added (not in original confirmed list) because iCal date handling is essential.
   All date utility wrappers live in `src/utils/index.ts`.

4. `AppLayout.vue` created as a layout wrapper component referenced by router children.
   This follows the Vue Router nested routes pattern for consistent shell rendering.

## Additional tools proposed (awaiting user approval)

- TypeScript (already included as required for Vite + Vue 3 DX)
- VueUse
- Vitest + Vue Test Utils
- unplugin-vue-components + unplugin-auto-import
- vee-validate + zod (form validation)
- lucide-vue-next (icons)

## Environment variables

All env vars are prefixed `VITE_` to be exposed to the browser bundle.
See `.env.example` for the full list.
Key variable: `VITE_API_BASE_URL` — base URL for the backend API.
