# Code Quality Rules

## General principles
- **Composition over complexity** — prefer small, focused composables and components over large monolithic ones
- **No premature abstraction** — don't create utilities or helpers until there are at least 2–3 concrete use cases
- **No dead code** — remove unused imports, variables, and components immediately

## Console and debugger
- `console.log` is allowed in development. ESLint will warn in production builds — remove before merging.
- `console.warn` / `console.error` are acceptable for non-critical issues.
- Never commit `debugger` statements.

## Comments
- Do not add comments explaining *what* the code does (code should be self-documenting).
- Add comments only when the *why* is not obvious:

```ts
// Offset by 1 day to match Go backend's inclusive-end convention
const endDate = addDays(event.endAt, -1)
```

## Error boundaries
- Handle async errors at the store level, not in `<template>` or `<script setup>`.
- Always provide user-facing feedback on failure via the notification store.

## No magic numbers
Extract repeated literal values into named constants:

```ts
// CORRECT
const SYNC_INTERVAL_MS = 30_000
setInterval(syncCalendars, SYNC_INTERVAL_MS)

// WRONG
setInterval(syncCalendars, 30000)
```

## Async/await
- Always `await` promises — never fire-and-forget unless explicitly intentional (add a comment).
- Use `try/catch` in store actions; let errors propagate naturally from service functions.

## Formatting (Prettier)
Enforced automatically — run `bun run format` before committing.
Key settings: no semicolons, single quotes, 100-char print width, trailing commas, 2-space indent.
