Scaffold a new Pinia store for the domain named: $ARGUMENTS

Read `CLAUDE.md` first to understand project conventions.

The domain name is the camelCase store name (e.g. `calendar`, `event`, `user`).
The store file will be created at `src/stores/<domain>.store.ts`.

---

## Rules

1. Use `defineStore` with the **setup function syntax** (not options syntax).
2. Store ID must be kebab-case (e.g. `'calendar-store'`).
3. Separate state (refs), getters (computed), and actions clearly with comments.
4. Import domain types from `@/types`.
5. Import the `http` client from `@/services/http` for API calls.
6. Use `useApi` composable from `@/composables/useApi` to wrap async operations.
7. Export the store from `src/stores/index.ts` — add the export line.

---

## Template to generate

Create `src/stores/<domain>.store.ts`:

```ts
/**
 * <Domain> Pinia store.
 * Manages <domain> state: list, selected item, loading/error.
 */

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { <DomainType> } from '@/types'

export const use<Domain>Store = defineStore('<domain>-store', () => {
  // ─── State ─────────────────────────────────────────────────────────────────

  const items = ref<<DomainType>[]>([])
  const selected = ref<<DomainType> | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // ─── Getters ────────────────────────────────────────────────────────────────

  const total = computed(() => items.value.length)
  const hasItems = computed(() => items.value.length > 0)

  // ─── Actions ────────────────────────────────────────────────────────────────

  async function fetchAll(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      // TODO: call http service
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  function setSelected(item: <DomainType> | null): void {
    selected.value = item
  }

  function reset(): void {
    items.value = []
    selected.value = null
    loading.value = false
    error.value = null
  }

  return {
    items,
    selected,
    loading,
    error,
    total,
    hasItems,
    fetchAll,
    setSelected,
    reset,
  }
})
```

Then add to `src/stores/index.ts`:
```ts
export { use<Domain>Store } from './<domain>.store'
```

After creating both files, confirm the paths and show the full generated content.
