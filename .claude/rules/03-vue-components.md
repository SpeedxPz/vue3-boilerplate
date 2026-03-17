# Vue Component Rules

## Always use `<script setup lang="ts">`
Never use Options API, `defineComponent`, or `<script>` without `setup`.

```vue
<!-- CORRECT -->
<script setup lang="ts">
const props = defineProps<{ label: string }>()
</script>

<!-- WRONG -->
<script lang="ts">
export default defineComponent({ ... })
</script>
```

## Props
- Define with a TypeScript interface passed to `defineProps<Props>()`
- Use `withDefaults` when any prop has a default value
- Keep the `Props` interface at the top of `<script setup>`

```vue
<script setup lang="ts">
interface Props {
  label: string
  variant?: 'primary' | 'secondary' | 'ghost'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false,
})
</script>
```

## Emits
- Use the typed overload of `defineEmits`
- Name events in `camelCase` (Vue will convert to `kebab-case` in templates)

```vue
<script setup lang="ts">
const emit = defineEmits<{
  submit: [value: string]
  'update:modelValue': [value: boolean]
  close: []
}>()
</script>
```

## Template rules
- Use `PascalCase` for component names in templates (e.g. `<AppButton>` not `<app-button>`)
- Prefer `v-bind` shorthand (`:`) and `v-on` shorthand (`@`)
- Never use `v-html` without explicit sanitization — ESLint will warn
- Always provide a `:key` for `v-for` loops; prefer a stable unique ID, never the array index

## Component file structure order
1. `<script setup lang="ts">`
2. `<template>`
3. `<style scoped>` (only when utilities alone cannot express the style)

## Reusable vs page components
- `src/components/common/` — stateless, purely presentational (receive everything via props/slots)
- `src/components/layout/` — app shell (header, sidebar, footer)
- `src/views/` — route-level pages; may own store connections and local state

## Auto-registered components
All components in `src/components/**` are auto-registered globally by `unplugin-vue-components`.
Do **not** manually import them in templates.
