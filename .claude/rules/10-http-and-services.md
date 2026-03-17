# HTTP & Service Layer Rules

## Never call `fetch` directly
All HTTP calls must go through `src/services/http.ts`. This ensures consistent:
- Base URL injection from `VITE_API_BASE_URL`
- Error normalisation via `HttpError`
- Future interceptor support (auth headers, refresh tokens)

## Service file structure
Each domain gets its own service file at `src/services/<domain>.service.ts`:

```ts
// src/services/calendar.service.ts
import { http } from './http'
import type { ICalCalendar } from '@/types'

export const calendarService = {
  list: () => http.get<ICalCalendar[]>('/calendars'),
  getById: (id: string) => http.get<ICalCalendar>(`/calendars/${id}`),
  create: (payload: CreateCalendarDto) => http.post<ICalCalendar>('/calendars', payload),
  update: (id: string, payload: UpdateCalendarDto) => http.put<ICalCalendar>(`/calendars/${id}`, payload),
  remove: (id: string) => http.delete(`/calendars/${id}`),
}
```

## DTOs
Request payload types (create/update) are defined as separate interfaces ending in `Dto`:
- `CreateCalendarDto`, `UpdateCalendarDto`
- Keep them in the service file or in `src/types/` if shared widely

## Error handling
- `HttpError` has `status`, `code`, `message`, and `details` fields
- Catch errors at the store level, not in components
- Surface user-facing messages via the notification store

```ts
try {
  await calendarService.create(payload)
} catch (e) {
  if (e instanceof HttpError && e.status === 422) {
    // handle validation errors via e.details
  }
  appStore.notify({ type: 'error', title: 'Failed to create calendar' })
}
```

## Environment variables
API base URL is read from `VITE_API_BASE_URL` (set in `.env`).
Always prefix frontend env vars with `VITE_` — unprefixed vars are not exposed to the browser.
