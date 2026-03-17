/**
 * Utility function barrel.
 * Keep each utility pure (no side effects, no global state).
 */

// ─── Date helpers (date-fns wrappers) ────────────────────────────────────────

import {
  format,
  formatDistanceToNow,
  parseISO,
  isValid,
  startOfDay,
  endOfDay,
  isSameDay,
  addDays,
  subDays,
} from 'date-fns'

export {
  format,
  formatDistanceToNow,
  parseISO,
  isValid,
  startOfDay,
  endOfDay,
  isSameDay,
  addDays,
  subDays,
}

/** Format a date as a human-readable string (e.g. "Mar 17, 2026"). */
export function formatDate(date: Date | string, pattern = 'MMM d, yyyy'): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  if (!isValid(d)) return '—'
  return format(d, pattern)
}

/** Format a date-time as a human-readable string (e.g. "Mar 17, 2026, 10:30 AM"). */
export function formatDateTime(date: Date | string): string {
  return formatDate(date, "MMM d, yyyy, h:mm a")
}

/** Format a date as an ISO date string (e.g. "2026-03-17"). */
export function toISODate(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

/** Convert an ISO string from the API into a Date object safely. */
export function parseApiDate(isoString: string): Date {
  const d = parseISO(isoString)
  if (!isValid(d)) throw new Error(`Invalid date string received: ${isoString}`)
  return d
}

// ─── String helpers ──────────────────────────────────────────────────────────

/** Truncate a string to maxLength characters, appending "…" if truncated. */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - 1) + '…'
}

/** Convert a string to title case. */
export function toTitleCase(str: string): string {
  return str.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
}

// ─── ID helpers ──────────────────────────────────────────────────────────────

/** Generate a simple client-side UUID v4. Use only for temporary UI keys, not persisted IDs. */
export function generateId(): string {
  return crypto.randomUUID()
}

// ─── Object helpers ──────────────────────────────────────────────────────────

/** Omit specific keys from an object (type-safe). */
export function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj }
  for (const key of keys) delete result[key]
  return result as Omit<T, K>
}

/** Pick specific keys from an object (type-safe). */
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  return keys.reduce(
    (acc, key) => {
      acc[key] = obj[key]
      return acc
    },
    {} as Pick<T, K>,
  )
}
