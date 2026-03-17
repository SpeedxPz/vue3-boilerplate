# iCal Frontend — Claude Code Reference

## Project overview

Vue 3 single-page application for managing iCal calendars, events, and subscriptions.
The backend is a Go/Fiber service (`ical` module) that exposes a REST API.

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

## Available scripts

```bash
bun run dev          # Start Vite dev server (http://localhost:5173)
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

## Folder structure

```
src/
├── assets/          # Static assets (images, fonts, global CSS)
│   └── main.css     # Tailwind directives + global component classes
├── components/
│   ├── common/      # Reusable UI components (AppButton, AppInput, etc.)
│   └── layout/      # App shell components (AppHeader, AppSidebar, AppLayout)
├── composables/     # Shared composition functions (useApi, useCalendar, etc.)
├── router/
│   └── index.ts     # Vue Router 4 route definitions
├── services/
│   └── http.ts      # Fetch-based HTTP client
├── stores/          # Pinia stores
│   ├── index.ts     # Store barrel export
│   └── app.store.ts # App-level UI state
├── types/
│   └── index.ts     # Shared TypeScript interfaces and type aliases
├── utils/
│   └── index.ts     # Pure utility functions (date helpers, string helpers)
├── views/           # Route-level page components
├── App.vue          # Root component
└── main.ts          # App entry point
```

## Naming conventions

| Artifact | Convention | Example |
|----------|-----------|---------|
| Components | PascalCase `.vue` | `AppButton.vue` |
| Views | PascalCase + `View` suffix | `HomeView.vue` |
| Composables | camelCase with `use` prefix | `useApi.ts` |
| Stores | camelCase + `.store.ts` | `app.store.ts` |
| Types/interfaces | PascalCase | `ICalEvent` |
| Utility functions | camelCase | `formatDate()` |
| CSS classes | kebab-case | `.btn-primary` |
| Route names | kebab-case | `'calendar-detail'` |

## Auto-imports

`unplugin-auto-import` + `unplugin-vue-components` are configured. The following are available **without explicit imports**:

- All Vue 3 APIs: `ref`, `computed`, `watch`, `onMounted`, etc.
- Vue Router: `useRouter`, `useRoute`
- Pinia: `defineStore`, `storeToRefs`
- VueUse: `useLocalStorage`, `useDark`, `useDebounce`, etc.
- Components in `src/components/**` (auto-registered globally)

Generated type declaration files (`src/auto-imports.d.ts`, `src/components.d.ts`) are git-ignored — they are regenerated on `bun run dev`.

## Import conventions

- Always use the `@/` alias for project-internal imports (never relative `../../`).
- Import types with `import type { ... }` (enforced by ESLint).
- Barrel exports: import stores from `@/stores`, not `@/stores/app.store`.
- date-fns: import individual functions, never the whole library.
- Do NOT manually import auto-imported symbols (Vue APIs, VueUse, router, pinia).

```ts
// Correct
import { useAppStore } from '@/stores'
import type { ICalEvent } from '@/types'
import { formatDate } from '@/utils'
import { format, parseISO } from 'date-fns'

// Incorrect
import { useAppStore } from '@/stores/app.store'
import * as dateFns from 'date-fns'
```

## Component conventions

- Always use `<script setup lang="ts">` (Composition API with script setup).
- Props: define with `defineProps<Props>()` using a TypeScript interface.
- Emits: define with `defineEmits<{ ... }>()` using the typed overload.
- Use `withDefaults` when props have default values.
- Do not use Options API.

```vue
<script setup lang="ts">
interface Props {
  label: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
</script>
```

## Store conventions

- Use `defineStore` with the **setup function syntax** (preferred over options API):

```ts
export const useMyStore = defineStore('my-store', () => {
  // state
  const items = ref<Item[]>([])

  // getters
  const total = computed(() => items.value.length)

  // actions
  function addItem(item: Item): void {
    items.value.push(item)
  }

  return { items, total, addItem }
})
```

- Store IDs must be unique kebab-case strings.
- Export stores from `src/stores/index.ts`.

## Composable conventions

- File: `src/composables/use<Name>.ts`
- Always accept and return reactive refs, not raw values.
- For API-driven composables, use `useApi` from `@/composables/useApi`.
- Always clean up side effects in `onUnmounted`.

## HTTP service conventions

- All API calls go through `src/services/http.ts`.
- Domain-specific service functions live in `src/services/<domain>.service.ts`.
- The `HttpError` class carries `status`, `code`, and `details`.
- Never use `fetch` directly in components or stores — always go through the `http` client.

## Tailwind CSS conventions

- Use the utility-first approach. Avoid writing custom CSS except for global base styles in `main.css`.
- Component-level styles use `<style scoped>` only for dynamic CSS that cannot be expressed with utilities.
- Global reusable component classes (`.btn`, `.card`, `.input`) are defined in `@layer components` in `main.css`.
- Responsive design: mobile-first with `sm:`, `md:`, `lg:` breakpoints.

## Testing conventions

- Test files: co-locate with the source file as `<name>.spec.ts`
- Use `describe` + `it` blocks; prefer declarative test names
- Each test gets a fresh Pinia instance via `setActivePinia(createPinia())` (handled in `src/test/setup.ts`)
- Component tests use `@vue/test-utils` `mount`/`shallowMount`
- Vitest globals (`describe`, `it`, `expect`, `beforeEach`, `vi`) are auto-imported — no import needed

## Code style

- No semicolons (enforced by Prettier).
- Single quotes for strings.
- 100-character print width.
- Trailing commas in multi-line structures.
- 2-space indent.
