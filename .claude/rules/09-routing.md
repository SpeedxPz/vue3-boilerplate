# Vue Router Rules

## Route definition
Define all routes in `src/router/index.ts`. Each route must have:
- `name` — kebab-case string, used for programmatic navigation
- `component` — lazy-loaded via `() => import('@/views/...')`
- `meta.title` — page title string

```ts
{
  path: '/calendars/:id',
  name: 'calendar-detail',
  component: () => import('@/views/CalendarDetailView.vue'),
  meta: { title: 'Calendar', requiresAuth: true },
}
```

## Lazy loading
Always lazy-load view components. Never use static imports for route components.

## Route meta
The `RouteMeta` interface is extended in `src/types/index.ts`:
```ts
interface RouteMeta {
  title?: string
  requiresAuth?: boolean
  layout?: 'default' | 'auth' | 'blank'
}
```
Add new meta fields there, not inline.

## Programmatic navigation
Use the `name` property, never hardcoded path strings:

```ts
// CORRECT
router.push({ name: 'calendar-detail', params: { id: calendar.id } })

// WRONG
router.push(`/calendars/${calendar.id}`)
```

## Layout routing
Views using the default layout are nested under the `AppLayout` parent route.
Auth/blank-layout views are top-level routes.

## Guards
Route-level guards belong in `src/router/index.ts` as `beforeEach` hooks.
Component-level guards (`onBeforeRouteLeave`, `onBeforeRouteUpdate`) belong in the view component.
