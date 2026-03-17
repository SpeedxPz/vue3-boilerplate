---
name: new-domain
description: Scaffold a complete domain (service + store + types) for a new feature area
---

Scaffold a complete domain for: $ARGUMENTS

$ARGUMENTS is the singular domain name in camelCase (e.g. `calendar`, `event`, `subscription`).

This skill creates 3 files and updates 2 existing files in one go.

---

## Step 1 — Derive names

From `$ARGUMENTS` (e.g. `calendar`):
- `Domain` = PascalCase: `Calendar`
- `domain` = camelCase: `calendar`
- `DOMAIN` = UPPER_SNAKE: `CALENDAR`
- Type name: `ICalCalendar` (or ask user if naming is unclear)
- Store ID: `'calendar'`
- API path: `/calendars`

## Step 2 — Create `src/types/<domain>.types.ts`

```ts
// ─── <Domain> domain types ──────────────────────────────────────────────────

export interface <DomainType> {
  id: string
  // TODO: add domain fields
  createdAt: Date
  updatedAt: Date
}
```

Then re-export from `src/types/index.ts`:
```ts
export type { <DomainType> } from './<domain>.types'
```

## Step 3 — Create `src/services/<domain>.service.ts`

```ts
import { http } from './http'
import type { <DomainType> } from '@/types'

export interface Create<Domain>Dto {
  // TODO: fields
}

export type Update<Domain>Dto = Partial<Create<Domain>Dto>

export const <domain>Service = {
  list(): Promise<<DomainType>[]> {
    return http.get('/<domain>s')
  },
  getById(id: string): Promise<<DomainType>> {
    return http.get(`/<domain>s/${id}`)
  },
  create(payload: Create<Domain>Dto): Promise<<DomainType>> {
    return http.post('/<domain>s', payload)
  },
  update(id: string, payload: Update<Domain>Dto): Promise<<DomainType>> {
    return http.put(`/<domain>s/${id}`, payload)
  },
  remove(id: string): Promise<void> {
    return http.delete(`/<domain>s/${id}`)
  },
}
```

## Step 4 — Create `src/stores/<domain>.store.ts`

```ts
import { <domain>Service } from '@/services/<domain>.service'
import type { <DomainType> } from '@/types'

export const use<Domain>Store = defineStore('<domain>', () => {
  // ─── State ──────────────────────────────────────────────────────────────────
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
      items.value = await <domain>Service.list()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  async function fetchById(id: string): Promise<void> {
    loading.value = true
    error.value = null
    try {
      selected.value = await <domain>Service.getById(id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  function reset(): void {
    items.value = []
    selected.value = null
    loading.value = false
    error.value = null
  }

  return { items, selected, loading, error, total, hasItems, fetchAll, fetchById, reset }
})
```

## Step 5 — Update `src/stores/index.ts`

Add: `export { use<Domain>Store } from './<domain>.store'`

## Step 6 — Output

List all created/modified files and their full content.
Remind the user to fill in the `TODO` fields in the type and DTO interfaces.
