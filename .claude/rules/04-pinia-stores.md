# Pinia Store Rules

## Always use the setup-function syntax
Never use the options-object form of `defineStore`.

```ts
// CORRECT — setup syntax
export const useCalendarStore = defineStore('calendar', () => {
  const calendars = ref<ICalCalendar[]>([])
  const selected = ref<ICalCalendar | null>(null)

  const total = computed(() => calendars.value.length)

  async function fetchAll() {
    calendars.value = await calendarService.list()
  }

  return { calendars, selected, total, fetchAll }
})

// WRONG — options syntax
export const useCalendarStore = defineStore('calendar', {
  state: () => ({ calendars: [] }),
  ...
})
```

## Store ID
- Must be a unique `kebab-case` string matching the store's domain
- Examples: `'app'`, `'calendar'`, `'auth'`, `'event'`

## State
- Declare all state as `ref<T>()` (or `reactive` for nested objects)
- Type state explicitly — do not rely on inference for complex types

## Getters
- Declare as `computed(() => ...)` — TypeScript infers the return type automatically

## Actions
- Declare as plain `function` declarations (not arrow functions) for hoisting clarity
- Handle loading/error state within the store when the action is used in multiple views:

```ts
const loading = ref(false)
const error = ref<string | null>(null)

async function fetchAll() {
  loading.value = true
  error.value = null
  try {
    calendars.value = await calendarService.list()
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}
```

## Barrel export
Every store must be exported from `src/stores/index.ts`.
Import stores via `@/stores`, never directly from the store file.

## Using stores in components
- Call `storeToRefs` to destructure reactive state (preserves reactivity)
- Destructure actions directly (they are not reactive)

```ts
const store = useCalendarStore()
const { calendars, loading } = storeToRefs(store)
const { fetchAll } = store
```
