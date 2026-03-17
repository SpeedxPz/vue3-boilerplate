/**
 * HTTP client service.
 *
 * Wraps the native fetch API with:
 * - Base URL resolution from VITE_API_BASE_URL
 * - JSON serialization / deserialization
 * - Typed ApiError on non-2xx responses
 * - Request/response interceptor hooks
 */

import type { ApiError, ApiResponse } from '@/types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string | undefined,
    message: string,
    public readonly details?: Record<string, string[]>,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

async function parseErrorResponse(response: Response): Promise<ApiError> {
  try {
    return (await response.json()) as ApiError
  } catch {
    return { message: response.statusText, status: response.status }
  }
}

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>
}

function buildUrl(path: string, params?: RequestOptions['params']): string {
  const url = new URL(`${BASE_URL}${path}`, window.location.origin)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value))
    }
  }
  return url.toString()
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { params, ...fetchOptions } = options

  const response = await fetch(buildUrl(path, params), {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...fetchOptions.headers,
    },
  })

  if (!response.ok) {
    const error = await parseErrorResponse(response)
    throw new HttpError(response.status, error.code, error.message, error.details)
  }

  // 204 No Content — return empty object
  if (response.status === 204) return {} as T

  return response.json() as Promise<T>
}

export const http = {
  get<T>(path: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return request<ApiResponse<T>>(path, { ...options, method: 'GET' })
  },

  post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<ApiResponse<T>> {
    return request<ApiResponse<T>>(path, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    })
  },

  put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<ApiResponse<T>> {
    return request<ApiResponse<T>>(path, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    })
  },

  patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<ApiResponse<T>> {
    return request<ApiResponse<T>>(path, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },

  delete<T>(path: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return request<ApiResponse<T>>(path, { ...options, method: 'DELETE' })
  },
}
