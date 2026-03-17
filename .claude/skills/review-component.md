---
name: review-component
description: Review a Vue component or composable against project rules and suggest fixes
---

Review the file: $ARGUMENTS

$ARGUMENTS can be a file path or component/composable name.

---

## Step 1 — Read the file

Read the target file in full. Also read the relevant rule files:
- `.claude/rules/03-vue-components.md`
- `.claude/rules/06-imports-and-aliases.md`
- `.claude/rules/07-typescript.md`
- `.claude/rules/08-styling.md`

## Step 2 — Audit against each rule category

Check and report on:

### Script setup
- [ ] Uses `<script setup lang="ts">` (not Options API)
- [ ] Props defined with TypeScript interface + `defineProps<Props>()`
- [ ] `withDefaults` used for optional props
- [ ] Emits defined with typed `defineEmits<{ ... }>()`
- [ ] No manual imports of auto-imported symbols (ref, computed, useRouter, etc.)

### Imports
- [ ] All internal imports use `@/` alias (no `../../`)
- [ ] Types imported with `import type`
- [ ] No duplicate imports of auto-registered components

### TypeScript
- [ ] No `any` — uses `unknown` with type guards where needed
- [ ] No `!` non-null assertions
- [ ] Optional chaining `?.` and `??` used instead of `||` for null-fallback

### Template
- [ ] Component names in `PascalCase`
- [ ] `v-for` has a `:key` that is a stable unique ID (not array index)
- [ ] No `v-html` without sanitization

### Styling
- [ ] Tailwind utility classes used (no inline `style=`)
- [ ] `<style scoped>` only used for styles Tailwind cannot express
- [ ] Icons use `lucide-vue-next` (not inline SVG)
- [ ] Icons have explicit `w-*` and `h-*` classes

### Logic
- [ ] Side effects cleaned up in `onUnmounted`
- [ ] No `console.log` left in code

## Step 3 — Report findings

For each violation found, output:
- **File:line** reference
- Rule violated
- Suggested fix (code snippet)

If no violations are found, state "No issues found."

## Step 4 — Apply fixes (optional)

If violations were found, ask: "Apply all fixes automatically?" and wait for confirmation before editing.
