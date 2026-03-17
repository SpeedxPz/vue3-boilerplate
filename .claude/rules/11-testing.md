# Testing Rules

## Framework
Use **Vitest** + **@vue/test-utils**. Test files are co-located with source files as `<name>.spec.ts`.

## Vitest globals
`describe`, `it`, `expect`, `beforeEach`, `afterEach`, `vi` are auto-imported in test files — no import needed.

## Test file placement
```
src/stores/calendar.store.ts       ← source
src/stores/calendar.store.spec.ts  ← test (co-located)

src/composables/useApi.ts
src/composables/useApi.spec.ts

src/components/common/AppButton.vue
src/components/common/AppButton.spec.ts
```

## Pinia in tests
Each test file gets a fresh Pinia instance. This is handled globally in `src/test/setup.ts`, but you can also reset per-test:

```ts
beforeEach(() => {
  setActivePinia(createPinia())
})
```

## Component tests
```ts
import { mount } from '@vue/test-utils'
import AppButton from '@/components/common/AppButton.vue'

describe('AppButton', () => {
  it('renders the label', () => {
    const wrapper = mount(AppButton, { props: { label: 'Save' } })
    expect(wrapper.text()).toContain('Save')
  })

  it('emits click', async () => {
    const wrapper = mount(AppButton, { props: { label: 'Save' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
```

## Store tests
Test store logic in isolation — no Vue component mounting needed:

```ts
describe('useCalendarStore', () => {
  it('fetches calendars', async () => {
    const store = useCalendarStore()
    vi.spyOn(calendarService, 'list').mockResolvedValue([mockCalendar])
    await store.fetchAll()
    expect(store.calendars).toHaveLength(1)
  })
})
```

## Mocking
- Use `vi.spyOn` to mock service calls — never mock the HTTP client directly
- Use `vi.fn()` for callback/handler mocks
- Reset mocks between tests with `vi.restoreAllMocks()` in `afterEach`

## What to test
- All Pinia store actions (success + error paths)
- Composables with non-trivial logic
- Components with meaningful interaction (form submit, conditional rendering)
- Utility functions in `src/utils/`

Do **not** test:
- Simple prop pass-through components with no logic
- Auto-generated code
