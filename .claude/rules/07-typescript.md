# TypeScript Rules

## No `any`
- ESLint warns on `any`. Use `unknown` and narrow with type guards instead.
- Exceptions: third-party library interop where types are unavailable — add a comment explaining why.

```ts
// CORRECT
function parseResponse(raw: unknown): ICalEvent {
  if (!isICalEvent(raw)) throw new Error('Invalid event shape')
  return raw
}

// AVOID
function parseResponse(raw: any): ICalEvent { ... }
```

## Explicit return types on public functions
Add explicit return types to exported functions and composables. Inference is fine for internal helpers.

```ts
// CORRECT — exported composable
export function useCalendars(): { calendars: Ref<ICalCalendar[]>; loading: Ref<boolean> } { ... }

// Fine — internal helper
function buildQueryString(params: Record<string, string>) {
  return new URLSearchParams(params).toString()
}
```

## Prefer interfaces over type aliases for object shapes
Use `interface` for object shapes (supports declaration merging, better error messages).
Use `type` for unions, intersections, and mapped types.

```ts
// CORRECT
interface CalendarFilters {
  search: string
  timezone?: string
}

type LoadingState = 'idle' | 'loading' | 'success' | 'error'
```

## Enums
Prefer `const` enums or union string types over regular enums to avoid runtime overhead:

```ts
// Preferred
type EventStatus = 'confirmed' | 'tentative' | 'cancelled'

// Acceptable for clarity
const enum RecurrenceFrequency {
  Daily = 'DAILY',
  Weekly = 'WEEKLY',
  Monthly = 'MONTHLY',
}
```

## Null handling
- Prefer `null` over `undefined` for intentionally absent values (consistent with Go backend JSON)
- Use optional chaining (`?.`) and nullish coalescing (`??`) — never `||` for null-fallback

```ts
const name = calendar?.name ?? 'Untitled'
```

## Non-null assertions
Avoid `!` non-null assertions. Narrow with a guard or an early return instead:

```ts
// CORRECT
if (!event) return
console.log(event.summary)

// AVOID
console.log(event!.summary)
```
