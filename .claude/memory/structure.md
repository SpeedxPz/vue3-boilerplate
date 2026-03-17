# iCal Frontend — Structure Reference

## Directory map

```
/root/workspace/code/bridge/ical-frontend/
├── public/                        # Static files served as-is
├── src/
│   ├── assets/
│   │   └── main.css               # Tailwind directives + @layer components
│   ├── components/
│   │   ├── common/
│   │   │   └── AppButton.vue      # Variant/size/loading button
│   │   └── layout/
│   │       ├── AppHeader.vue      # Top nav bar with sidebar toggle
│   │       ├── AppLayout.vue      # Shell wrapper (header + sidebar + RouterView)
│   │       └── AppSidebar.vue     # Left navigation sidebar
│   ├── composables/
│   │   └── useApi.ts              # Generic API call wrapper with loading/error state
│   ├── router/
│   │   └── index.ts               # Vue Router 4 routes with lazy imports
│   ├── services/
│   │   └── http.ts                # Typed fetch wrapper (get/post/put/patch/delete)
│   ├── stores/
│   │   ├── index.ts               # Store barrel export
│   │   └── app.store.ts           # Global UI state (sidebar, notifications, title)
│   ├── types/
│   │   └── index.ts               # ApiResponse, ICalEvent, ICalCalendar, UI types
│   ├── utils/
│   │   └── index.ts               # Pure helpers: formatDate, truncate, generateId...
│   ├── views/
│   │   ├── CalendarsView.vue      # /calendars route
│   │   ├── HomeView.vue           # / (root) route
│   │   └── NotFoundView.vue       # 404 catch-all route
│   ├── App.vue                    # Root component (single RouterView)
│   └── main.ts                    # App bootstrap: createApp + Pinia + Router
├── .claude/
│   ├── commands/
│   │   ├── new-component.md       # /new-component slash command
│   │   ├── new-composable.md      # /new-composable slash command
│   │   ├── new-store.md           # /new-store slash command
│   │   └── new-view.md            # /new-view slash command
│   ├── memory/
│   │   ├── project.md             # This project's tech decisions
│   │   └── structure.md           # This file
│   ├── hooks/
│   │   └── env-protection.sh      # Pre-read hook
│   ├── settings.json              # Permissions (bun + vite allowed)
│   └── settings.local.json        # Local overrides
├── .env.example                   # Env var documentation
├── .eslintrc.cjs                  # ESLint: Vue 3 + TS rules
├── .gitignore
├── .prettierrc                    # Prettier: no semi, single quote, 100 width
├── CLAUDE.md                      # Project conventions reference
├── index.html                     # Vite entry point
├── package.json                   # Dependencies + scripts
├── postcss.config.js              # autoprefixer + tailwindcss
├── tailwind.config.js             # Content paths + primary color palette
├── tsconfig.json                  # References tsconfig.app + tsconfig.node
├── tsconfig.app.json              # App source TS config with @/ path alias
└── tsconfig.node.json             # Vite config TS settings
```

## Routing structure

```
/                     → AppLayout (shell)
  /                   → HomeView         (name: home)
  /calendars          → CalendarsView    (name: calendars)
/:pathMatch(.*)       → NotFoundView     (name: not-found)
```

## Store list

| Store ID | File | Responsibility |
|----------|------|---------------|
| `app` | `app.store.ts` | Sidebar state, notifications, page title |

## Service layer

| File | Exports | Purpose |
|------|---------|---------|
| `services/http.ts` | `http`, `HttpError` | All HTTP requests |

## Composable list

| File | Exports | Purpose |
|------|---------|---------|
| `composables/useApi.ts` | `useApi` | Loading/error wrapper for API calls |
