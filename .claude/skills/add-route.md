---
name: add-route
description: Add a new route entry to the Vue Router configuration
---

Add a new route: $ARGUMENTS

$ARGUMENTS format: `<path> <ViewName>` — e.g. `calendars/new CalendarCreateView`
Or just a view name if the path is obvious: `CalendarCreateView`

---

## Step 1 — Read the router file

Read `src/router/index.ts` in full before making any changes.

## Step 2 — Determine placement

- If the view uses the default app layout (header + sidebar), it must be added as a **child** of the `AppLayout` parent route.
- If it's an auth/blank layout page, add it at the **top level**.

## Step 3 — Rules

1. Always use `() => import('@/views/<ViewName>.vue')` — no static imports.
2. Route `name` must be `kebab-case` and unique across all routes.
3. Route `path` must not have a leading `/` for nested children routes.
4. Include `meta.title` with a human-readable page title.
5. If the route requires authentication, add `meta.requiresAuth: true`.
6. If the route has dynamic segments, document the param name (e.g. `:id`).

## Step 4 — Template

```ts
{
  path: '<path>',
  name: '<kebab-case-name>',
  component: () => import('@/views/<ViewName>.vue'),
  meta: { title: '<Human Readable Title>', requiresAuth: true },
},
```

## Step 5 — Output

Show the updated `src/router/index.ts` with the new route clearly visible.
If the view file does not yet exist, remind the user to run `/new-view <ViewName>`.
