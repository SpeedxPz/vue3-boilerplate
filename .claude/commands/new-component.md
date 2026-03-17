Scaffold a new reusable Vue 3 component named: $ARGUMENTS

Read `CLAUDE.md` first to understand project conventions.

The component name should be PascalCase (e.g. `AppModal`, `CalendarCard`).
Place it in `src/components/common/` unless it is a layout component, in which case use `src/components/layout/`.

---

## Rules

1. Use `<script setup lang="ts">` — no Options API.
2. Define props with a TypeScript interface + `defineProps<Props>()`.
3. Define emits with `defineEmits<{ ... }>()` typed overload.
4. Use `withDefaults` for any optional props with defaults.
5. Import path aliases: always `@/` (never relative `../../`).
6. Apply Tailwind CSS utility classes — no inline styles.
7. Add a JSDoc comment block at the top of `<script setup>` describing what the component does and listing props.

---

## Template to generate

Create `src/components/common/<ComponentName>.vue` with the following structure:

```vue
<script setup lang="ts">
/**
 * <ComponentName> — <one-line description>.
 *
 * Props:
 *   <propName> - <description>
 */

// imports here

interface Props {
  // props here
}

const props = withDefaults(defineProps<Props>(), {
  // defaults here
})

const emit = defineEmits<{
  // events here
}>()
</script>

<template>
  <!-- component markup -->
</template>
```

After creating the file, confirm the path and show the full generated content.
