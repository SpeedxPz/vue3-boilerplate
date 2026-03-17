# Vue 3 Boilerplate

A production-ready Vue 3 SPA boilerplate with TypeScript, Pinia, Vue Router, Tailwind CSS, and a full testing setup. Originally scaffolded for the **iCal frontend** — a calendar management application backed by a Go/Fiber REST API.

## Tech stack

| Concern | Library | Version |
|---------|---------|---------|
| Framework | Vue 3 | ^3.4 |
| Build tool | Vite | ^5.2 |
| Language | TypeScript | ^5.4 |
| State | Pinia | ^2.1 |
| Routing | Vue Router | ^4.3 |
| Styling | Tailwind CSS | ^3.4 |
| Composable utils | VueUse | ^10.9 |
| Form validation | vee-validate + zod | ^4 / ^3 |
| Icons | lucide-vue-next | ^0.376 |
| Testing | Vitest + @vue/test-utils | ^1.5 / ^2.4 |
| Auto-imports | unplugin-auto-import + unplugin-vue-components | ^0.17 / ^0.27 |
| Date handling | date-fns | ^3.6 |
| Linting | ESLint + Prettier | ^8 / ^3 |
| Runtime | Bun | latest |

## Getting started

**Prerequisites:** [Bun](https://bun.sh) installed.

```bash
# Install dependencies
bun install

# Copy and configure environment
cp .env.example .env
# Set VITE_API_BASE_URL to your backend URL

# Start dev server (http://localhost:5173)
bun run dev
```

## Scripts

```bash
bun run dev          # Start Vite dev server
bun run build        # Type-check + production build → dist/
bun run preview      # Preview the production build
bun run lint         # ESLint with auto-fix
bun run lint:check   # ESLint without auto-fix (CI)
bun run format       # Prettier write
bun run format:check # Prettier check (CI)
bun run type-check   # vue-tsc --noEmit
bun run test         # Vitest watch mode
bun run test:run     # Vitest single run (CI)
bun run test:coverage # Vitest with coverage report
```

## Project structure

```
src/
├── assets/          # Static assets and global CSS (Tailwind directives)
├── components/
│   ├── common/      # Reusable UI components (AppButton, AppInput, etc.)
│   └── layout/      # App shell components (AppHeader, AppSidebar, AppLayout)
├── composables/     # Shared composition functions (useApi, etc.)
├── router/
│   └── index.ts     # Vue Router 4 route definitions
├── services/
│   └── http.ts      # Fetch-based HTTP client
├── stores/          # Pinia stores
│   ├── index.ts     # Store barrel export
│   └── app.store.ts # App-level UI state (notifications, sidebar, page title)
├── types/
│   └── index.ts     # Shared TypeScript interfaces and type aliases
├── utils/
│   └── index.ts     # Pure utility functions
├── views/           # Route-level page components
├── App.vue          # Root component
└── main.ts          # App entry point
```

## Auto-imports

Vue APIs, Vue Router, Pinia, and VueUse composables are all auto-imported — no explicit imports needed in components or composables. Components in `src/components/**` are also globally registered.

Auto-imported symbols include: `ref`, `computed`, `watch`, `onMounted`, `useRouter`, `useRoute`, `defineStore`, `storeToRefs`, and all `use*` composables from VueUse.

## Key patterns

### HTTP client

All API calls go through `src/services/http.ts`. It wraps `fetch` with base URL injection, JSON serialization, and typed `HttpError` on non-2xx responses.

```ts
// src/services/calendar.service.ts
import { http } from './http'

export const calendarService = {
  list: () => http.get<ICalCalendar[]>('/calendars'),
  getById: (id: string) => http.get<ICalCalendar>(`/calendars/${id}`),
  create: (payload: CreateCalendarDto) => http.post<ICalCalendar>('/calendars', payload),
}
```

### Data fetching composable

`useApi` wraps any async function with reactive `data`, `loading`, `error`, and `state` refs:

```ts
const { data: calendars, loading, execute: fetchCalendars } = useApi(() => calendarService.list())
await fetchCalendars()
```

### Pinia stores (setup syntax)

```ts
export const useCalendarStore = defineStore('calendar', () => {
  const calendars = ref<ICalCalendar[]>([])
  const loading = ref(false)

  async function fetchAll() {
    loading.value = true
    try {
      const res = await calendarService.list()
      calendars.value = res.data
    } finally {
      loading.value = false
    }
  }

  return { calendars, loading, fetchAll }
})
```

### Form validation

Forms use vee-validate + zod. Schemas are defined outside components:

```ts
// In the service file
export const createCalendarSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  timezone: z.string().min(1, 'Timezone is required'),
})
```

```vue
<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'

const { handleSubmit, defineField, errors } = useForm({
  validationSchema: toTypedSchema(createCalendarSchema),
})
const [name, nameAttrs] = defineField('name')
</script>
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Base URL for the backend REST API |

All frontend env vars must be prefixed with `VITE_`.

## Testing

Test files are co-located with source files as `<name>.spec.ts`. Vitest globals (`describe`, `it`, `expect`, `vi`) are auto-imported.

```bash
bun run test:run      # Run all tests once
bun run test:coverage # Run with coverage report
```

Each test suite gets a fresh Pinia instance via `src/test/setup.ts`.

## Conventions

- `@/` alias for all project-internal imports
- `import type` for TypeScript types (ESLint enforced)
- `<script setup lang="ts">` only — no Options API
- Store actions handle loading/error state; components do not catch errors
- Errors surfaced to users via `useAppStore().notify()`
- Mobile-first responsive design with Tailwind breakpoints
- Dark mode via `useDark()` (VueUse), configured with `darkMode: 'class'`
