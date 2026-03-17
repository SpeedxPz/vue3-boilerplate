/**
 * useApi — base composable for making API calls with loading/error state management.
 *
 * Usage:
 *   const { data, loading, error, execute } = useApi(() => calendarService.list())
 *   await execute()
 */

import { ref, type Ref } from 'vue'
import { HttpError } from '@/services/http'
import type { LoadingState } from '@/types'

export interface UseApiReturn<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  state: Ref<LoadingState>
  execute: (...args: unknown[]) => Promise<T | null>
  reset: () => void
}

export function useApi<T>(
  apiFn: (...args: unknown[]) => Promise<T>,
  options: {
    immediate?: boolean
    initialData?: T | null
    onSuccess?: (data: T) => void
    onError?: (error: HttpError | Error) => void
  } = {},
): UseApiReturn<T> {
  const { initialData = null, onSuccess, onError } = options

  const data = ref<T | null>(initialData) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)
  const state = ref<LoadingState>('idle')

  function reset(): void {
    data.value = initialData
    loading.value = false
    error.value = null
    state.value = 'idle'
  }

  async function execute(...args: unknown[]): Promise<T | null> {
    loading.value = true
    error.value = null
    state.value = 'loading'

    try {
      const result = await apiFn(...args)
      data.value = result
      state.value = 'success'
      onSuccess?.(result)
      return result
    } catch (err) {
      state.value = 'error'
      if (err instanceof HttpError) {
        error.value = err.message
        onError?.(err)
      } else if (err instanceof Error) {
        error.value = err.message
        onError?.(err)
      } else {
        error.value = 'An unexpected error occurred'
      }
      return null
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, state, execute, reset }
}
