---
name: test-unit
description: Generate Vitest unit tests for a given source file
---

Generate Vitest unit tests for: $ARGUMENTS

$ARGUMENTS can be:
- A file path: `src/stores/calendar.store.ts`
- A component name: `AppButton`
- A composable name: `useApi`

---

## Step 1 — Read the source file

Read the target source file in full before writing any tests. Understand:
- What it exports (functions, composable, store, component)
- What state/props it accepts
- What it returns / emits
- Edge cases visible from the implementation

## Step 2 — Determine the test type and apply the correct pattern

### Store test (`*.store.ts`)
```ts
import { useXxxStore } from '@/stores'
import { createPinia, setActivePinia } from 'pinia'

describe('useXxxStore', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('initial state is correct', () => { ... })
  it('<action> sets loading then resolves', async () => {
    vi.spyOn(xxxService, 'list').mockResolvedValue([mockItem])
    const store = useXxxStore()
    await store.fetchAll()
    expect(store.items).toHaveLength(1)
    expect(store.loading).toBe(false)
  })
  it('<action> sets error on failure', async () => {
    vi.spyOn(xxxService, 'list').mockRejectedValue(new Error('Network error'))
    const store = useXxxStore()
    await store.fetchAll()
    expect(store.error).toBe('Network error')
  })
})
```

### Composable test (`use*.ts`)
```ts
import { useXxx } from '@/composables/useXxx'

describe('useXxx', () => {
  it('returns expected initial state', () => {
    const { data, loading } = useXxx()
    expect(loading.value).toBe(false)
    expect(data.value).toBeNull()
  })
})
```

### Component test (`*.vue`)
```ts
import { mount } from '@vue/test-utils'
import XxxComponent from '@/components/common/XxxComponent.vue'

describe('XxxComponent', () => {
  it('renders with required props', () => {
    const wrapper = mount(XxxComponent, { props: { label: 'Test' } })
    expect(wrapper.text()).toContain('Test')
  })
  it('emits event on interaction', async () => {
    const wrapper = mount(XxxComponent, { props: { label: 'Test' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
```

### Utility function test (`utils/*.ts`)
```ts
import { myUtil } from '@/utils'

describe('myUtil', () => {
  it('handles normal input', () => { ... })
  it('handles edge case: empty input', () => { ... })
  it('handles edge case: null/undefined', () => { ... })
})
```

## Step 3 — Rules

1. Co-locate the test file next to the source: `foo.ts` → `foo.spec.ts`
2. Do NOT import `describe`, `it`, `expect`, `beforeEach`, `vi` — they are auto-imported by Vitest globals
3. Cover: happy path, error path, and at least one edge case per public function/action
4. Mock only at the service boundary (`vi.spyOn(service, 'method')`) — never mock `http` or `fetch` directly
5. Add `afterEach(() => vi.restoreAllMocks())` whenever `vi.spyOn` is used
6. Use `mockItem` / `mockCalendar` etc. as local const fixtures at the top of the describe block

## Step 4 — Output

Create the `.spec.ts` file and show its full content.
Run `bun run test:run` and report any failures.
