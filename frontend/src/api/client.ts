import type { ApiError, ApiResult } from './types';

export const API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || 'http://localhost:8000/api/v1'
).replace(/\/+$/, '');

function createRequestId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `req_${crypto.randomUUID()}`;
  }
  return `req_${Date.now().toString(36)}`;
}

export function mockApiSuccess<T>(data: T, requestId = createRequestId()): ApiResult<T> {
  return {
    ok: true,
    data,
    meta: {
      request_id: requestId,
      timestamp: new Date().toISOString(),
    },
  };
}

export function mockApiError(
  error: Omit<ApiError, 'request_id'> & { request_id?: string },
): ApiResult<never> {
  return {
    ok: false,
    error: {
      ...error,
      request_id: error.request_id ?? createRequestId(),
    },
  };
}

function normalizeErrorPayload(
  payload: unknown,
  fallbackRequestId: string,
  status: number,
): ApiError {
  if (payload && typeof payload === 'object' && 'error' in payload) {
    const raw = (payload as { error?: unknown }).error;
    if (raw && typeof raw === 'object') {
      const err = raw as Record<string, unknown>;
      return {
        code: typeof err.code === 'string' ? err.code : `HTTP_${status}`,
        message:
          typeof err.message === 'string' ? err.message : 'Something went wrong. Please retry.',
        request_id: typeof err.request_id === 'string' ? err.request_id : fallbackRequestId,
        retryable: typeof err.retryable === 'boolean' ? err.retryable : status >= 500,
        details: err.details,
      };
    }
  }

  return {
    code: `HTTP_${status}`,
    message: 'Something went wrong. Please retry.',
    request_id: fallbackRequestId,
    retryable: status >= 500,
  };
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const requestId = createRequestId();

  try {
    const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
      ...init,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'X-Request-ID': requestId,
        ...(init?.headers ?? {}),
      },
    });

    const responseRequestId = response.headers.get('X-Request-ID') ?? requestId;
    const payload: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        ok: false,
        error: normalizeErrorPayload(payload, responseRequestId, response.status),
      };
    }

    if (payload && typeof payload === 'object' && 'data' in payload) {
      const body = payload as { data: T; meta?: { request_id?: string; timestamp?: string } };
      return {
        ok: true,
        data: body.data,
        meta: {
          request_id: body.meta?.request_id ?? responseRequestId,
          timestamp: body.meta?.timestamp,
        },
      };
    }

    return {
      ok: true,
      data: payload as T,
      meta: { request_id: responseRequestId },
    };
  } catch {
    return mockApiError({
      code: 'NETWORK_ERROR',
      message: 'Could not reach the server. Check your connection and try again.',
      request_id: requestId,
      retryable: true,
    });
  }
}
