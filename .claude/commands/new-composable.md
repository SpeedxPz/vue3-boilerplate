Scaffold a new Vue 3 composable named: $ARGUMENTS

Read `CLAUDE.md` first to understand project conventions.

The composable name must start with `use` (e.g. `useCalendar`, `useEventFilter`).
The file is created at `src/composables/<composableName>.ts`.

---

## Rules

1. The function name must start with `use`.
2. Always return an object of named refs/computed/functions — never a tuple.
3. Accept options as a single typed object parameter when there are multiple inputs.
4. Clean up side effects (`watch`, `interval`, `listener`) in `onUnmounted`.
5. For API-driven composables, use `useApi` from `@/composables/useApi`.
6. Import types from `@/types`, utilities from `@/utils`.
7. Add JSDoc above the function signature.

---

## Template to generate

Create `src/composables/<composableName>.ts`:

```ts
/**
 * <composableName> — <one-line description>.
 *
 * @example
 * const { data, loading, error, execute } = <composableName>()
 */

import { ref, computed, onUnmounted } from 'vue'
// import { useApi } from '@/composables/useApi'
// import type { ... } from '@/types'

export interface Use<Name>Options {
  // option fields here
}

export function <composableName>(options: Use<Name>Options = {}) {
  // ─── State ────────────────────────────────────────────────────────────────

  // ─── Computed ─────────────────────────────────────────────────────────────

  // ─── Methods ──────────────────────────────────────────────────────────────

  // ─── Lifecycle ────────────────────────────────────────────────────────────

  onUnmounted(() => {
    // cleanup
  })

  return {
    // expose reactive state and methods
  }
}
```

After creating the file, confirm the path and show the full generated content.
