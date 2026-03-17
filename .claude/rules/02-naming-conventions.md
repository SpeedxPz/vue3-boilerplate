# Naming Conventions

## Files & folders
| Artifact | Convention | Example |
|----------|-----------|---------|
| Vue components | `PascalCase.vue` | `AppButton.vue`, `CalendarCard.vue` |
| View components | `PascalCase` + `View` suffix | `HomeView.vue`, `CalendarDetailView.vue` |
| Composables | `camelCase` with `use` prefix | `useCalendar.ts`, `useEventFilter.ts` |
| Pinia stores | `camelCase` + `.store.ts` | `calendar.store.ts`, `auth.store.ts` |
| Service files | `camelCase` + `.service.ts` | `calendar.service.ts` |
| Test files | co-located, same name + `.spec.ts` | `app.store.spec.ts` |
| Type-only files | `camelCase` or `PascalCase` | `index.ts`, `calendar.types.ts` |
| Utility files | `camelCase` | `dateHelpers.ts` |

## Code identifiers
| Kind | Convention | Example |
|------|-----------|---------|
| TypeScript interfaces | `PascalCase` | `ICalEvent`, `ApiResponse<T>` |
| TypeScript type aliases | `PascalCase` | `LoadingState`, `SelectOption` |
| Enum values | `UPPER_SNAKE_CASE` | `EventStatus.CONFIRMED` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_RETRY_COUNT` |
| Functions / methods | `camelCase` | `fetchCalendars()`, `formatDate()` |
| Pinia store IDs | `kebab-case` | `'app'`, `'calendar'`, `'auth'` |
| Route names | `kebab-case` | `'calendar-detail'`, `'event-edit'` |
| CSS / Tailwind custom classes | `kebab-case` | `.btn-primary`, `.card-header` |
| Vue emit event names | `camelCase` in `defineEmits`, `kebab-case` in template | `update:modelValue` |
