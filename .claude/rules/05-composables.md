# Composable Rules

## Naming & location
- File: `src/composables/use<Name>.ts`
- Function name must match the file name: `useCalendarFilter` in `useCalendarFilter.ts`

## Return reactive refs, never raw values
```ts
// CORRECT
export function useCounter(initial = 0) {
  const count = ref(initial)
  function increment() { count.value++ }
  return { count, increment }   // count is a Ref<number>
}

// WRONG
export function useCounter(initial = 0) {
  let count = initial            // loses reactivity when destructured
  ...
}
```

## Clean up side effects
Always register cleanup in `onUnmounted` (or return a `stop` function for composables used outside components):

```ts
export function useEventPolling(intervalMs = 30_000) {
  const events = ref<ICalEvent[]>([])

  const timer = setInterval(async () => {
    events.value = await eventService.list()
  }, intervalMs)

  onUnmounted(() => clearInterval(timer))

  return { events }
}
```

## API composables
For composables that wrap HTTP calls, use `useApi` from `@/composables/useApi` as the base:

```ts
import { useApi } from '@/composables/useApi'

export function useCalendars() {
  const { data, loading, error, execute } = useApi(() => calendarService.list())
  return { calendars: data, loading, error, refresh: execute }
}
```

## VueUse
Prefer VueUse utilities over re-implementing common patterns.
All VueUse composables are auto-imported — no explicit import needed.

Common ones: `useLocalStorage`, `useDark`, `useDebounce`, `useThrottle`,
`useEventListener`, `useIntersectionObserver`, `useWindowSize`, `useClipboard`
