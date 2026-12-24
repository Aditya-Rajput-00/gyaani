export interface ApiMeta {
  request_id: string;
  timestamp?: string;
}

export interface ApiError {
  code: string;
  message: string;
  request_id: string;
  retryable?: boolean;
  details?: unknown;
}

export interface ApiSuccessResult<T> {
  ok: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiErrorResult {
  ok: false;
  error: ApiError;
}

export type ApiResult<T> = ApiSuccessResult<T> | ApiErrorResult;
