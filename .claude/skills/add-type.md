---
name: add-type
description: Add a new TypeScript type or interface to the shared types barrel
---

Add a new type/interface: $ARGUMENTS

$ARGUMENTS is the interface or type name (e.g. `CalendarFilter`, `EventRecurrence`).

---

## Step 1 — Read the types file

Read `src/types/index.ts` in full to understand existing types and avoid naming conflicts.

## Step 2 — Determine where to place it

| Scenario | Placement |
|----------|-----------|
| Shared across multiple domains | `src/types/index.ts` |
| Used only within one domain | `src/types/<domain>.types.ts` (create if needed, re-export from `index.ts`) |
| DTO for a service call | `src/services/<domain>.service.ts` |
| Vue Router meta extension | `declare module 'vue-router'` block in `src/types/index.ts` |

## Step 3 — Rules

1. Use `interface` for object shapes, `type` for unions / intersections / mapped types.
2. Keep related types grouped under a section comment: `// ─── Section Name ───`
3. Export everything — no unexported types in shared files.
4. If the type is a domain model, prefix with the domain: `ICalEvent`, `ICalCalendar`.
5. If the type is a UI helper, keep it generic: `LoadingState`, `SelectOption<T>`.

## Step 4 — Output

Show the type definition and the updated file section where it was inserted.
