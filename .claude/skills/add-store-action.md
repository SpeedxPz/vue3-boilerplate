---
name: add-store-action
description: Add a new async action (with loading/error state) to an existing Pinia store
---

Add a new action to the store: $ARGUMENTS

$ARGUMENTS format: `<storeName> <actionName>` — e.g. `calendar fetchById` or `event create`

---

## Step 1 — Read the store file

Find and read `src/stores/<storeName>.store.ts` before making any changes.

## Step 2 — Add the action following this pattern

```ts
async function <actionName>(<params>): Promise<void> {
  loading.value = true
  error.value = null
  try {
    // call the service
    const result = await <domain>Service.<method>(<params>)
    // update state
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unknown error'
    throw err  // re-throw so the caller can handle it too
  } finally {
    loading.value = false
  }
}
```

## Step 3 — Rules

1. Place the new action in the `// ─── Actions ───` section
2. Add the action name to the `return { ... }` object at the bottom of the store
3. If the action needs a new state ref (e.g. `selectedItem`), add it under `// ─── State ───`
4. If the action introduces a new computed value, add it under `// ─── Getters ───`
5. Do NOT change unrelated parts of the store

## Step 4 — Output

Show the full updated store file content after the edit.
