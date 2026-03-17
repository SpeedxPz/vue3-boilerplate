# Styling Rules (Tailwind CSS)

## Utility-first
Write styles as Tailwind utility classes in the template. Avoid custom CSS for anything Tailwind can express.

## `<style scoped>` — when to use
Only for styles that cannot be expressed with utilities:
- CSS custom properties / variables
- Complex `::before` / `::after` pseudo-elements
- Third-party library overrides

```vue
<!-- Fine: complex pseudo or custom property -->
<style scoped>
.calendar-grid {
  --cell-min-height: 80px;
  grid-template-rows: repeat(auto-fill, minmax(var(--cell-min-height), 1fr));
}
</style>
```

## Global component classes
Define reusable component-level classes in `src/assets/main.css` inside `@layer components`:

```css
@layer components {
  .btn-primary {
    @apply inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white font-medium
           hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors;
  }
}
```

Never define global component classes in `<style>` blocks inside `.vue` files.

## Responsive design — mobile-first
Use Tailwind breakpoints mobile-first: `sm:` → `md:` → `lg:` → `xl:`

```vue
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
```

## Dark mode
Use `dark:` variants. Toggle is managed via VueUse `useDark()` composable (auto-imported).
The Tailwind config uses `darkMode: 'class'`.

## Color usage
Use semantic Tailwind colors consistently:
- Primary actions: `blue-600` / `blue-700`
- Danger / destructive: `red-600`
- Success: `green-600`
- Warning: `yellow-500`
- Neutral text: `gray-900` / `gray-500`
- Borders: `gray-200` (light) / `gray-700` (dark)

## Icons
Use `lucide-vue-next` for all icons. Components are tree-shaken per icon used.
Icons are auto-imported via `unplugin-vue-components`.

```vue
<!-- No import needed -->
<CalendarIcon class="w-5 h-5 text-gray-500" />
<PlusIcon class="w-4 h-4" />
```

Always set explicit `w-*` and `h-*` on icons.
