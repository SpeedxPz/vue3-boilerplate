/**
 * Shared TypeScript type definitions for the iCal frontend.
 * Domain-specific types should live alongside their respective store or service.
 */

// ─── API response shapes ────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResponse<T = unknown> {
  data: T[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export interface ApiError {
  message: string
  code?: string
  status: number
  details?: Record<string, string[]>
}

// ─── Calendar / iCal domain types ───────────────────────────────────────────

export interface ICalEvent {
  id: string
  uid: string
  summary: string
  description?: string
  location?: string
  startAt: Date
  endAt: Date
  allDay: boolean
  rrule?: string
  calendarId: string
  createdAt: Date
  updatedAt: Date
}

export interface ICalCalendar {
  id: string
  name: string
  color: string
  description?: string
  timezone: string
  isPublic: boolean
  ownerId: string
  createdAt: Date
  updatedAt: Date
}

export interface ICalSubscription {
  id: string
  url: string
  calendarId: string
  lastSyncedAt?: Date
  syncIntervalMinutes: number
}

// ─── UI helper types ─────────────────────────────────────────────────────────

export type LoadingState = 'idle' | 'loading' | 'success' | 'error'

export interface SelectOption<T = string> {
  label: string
  value: T
  disabled?: boolean
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface NotificationItem {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message?: string
  durationMs?: number
}

// ─── Router meta ─────────────────────────────────────────────────────────────

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    requiresAuth?: boolean
    layout?: 'default' | 'auth' | 'blank'
  }
}
