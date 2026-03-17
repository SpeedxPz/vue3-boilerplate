Scaffold a new Vue 3 view (page) named: $ARGUMENTS

Read `CLAUDE.md` first to understand project conventions.

The view name should be PascalCase with a `View` suffix (e.g. `CalendarDetailView`).
The file is created at `src/views/<ViewName>.vue`.
A route entry is also added to `src/router/index.ts`.

---

## Rules

1. Use `<script setup lang="ts">` — no Options API.
2. Call `appStore.setPageTitle('<Page Title>')` inside `onMounted`.
3. Import from `@/stores` for the app store.
4. Import components from `@/components/...`.
5. Use Tailwind utility classes throughout.
6. Add a route entry in `src/router/index.ts` using lazy import (dynamic `() => import(...)`).

---

## Step 1 — Create the view

Create `src/views/<ViewName>.vue`:

```vue
<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores'

const appStore = useAppStore()

onMounted(() => {
  appStore.setPageTitle('<Page Title>')
})
</script>

<template>
  <div class="space-y-6">
    <div class="card">
      <h2 class="text-xl font-semibold text-gray-900"><Page Title></h2>
      <p class="mt-1 text-sm text-gray-500">Page description here.</p>
    </div>
  </div>
</template>
```

---

## Step 2 — Register the route

Open `src/router/index.ts` and add a route entry under the appropriate parent route:

```ts
{
  path: '<kebab-case-path>',
  name: '<kebab-case-name>',
  component: () => import('@/views/<ViewName>.vue'),
  meta: { title: '<Page Title>' },
},
```

After creating/modifying both files, confirm the paths and show the full generated content of both.
