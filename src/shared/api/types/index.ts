import type { AxiosError } from "axios";
import type { API_ERROR_TYPE } from "@shared/api/constants";

export interface FailedQueueItem {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

export type AuthToken = string | null;

export type ApiErrorType = (typeof API_ERROR_TYPE)[keyof typeof API_ERROR_TYPE];

export interface ApiError {
  type: ApiErrorType;
  code?: string | null;
  message: string;
  details?: unknown;
  status?: number;
  timestamp: string;
  originalError?: unknown;
}

export interface ApiErrorResponse {
  code?: string;
  message?: string;
  details?: unknown;
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
}

export type ApiAxiosError = AxiosError<ApiErrorResponse>;

export type MutationOptions<TData = unknown, TError = ApiError> = {
  onSuccess?: (data: TData) => void;
  onError?: (error: TError) => void;
};

export type ApiResponse<T> = { success: boolean; data: T };

export type PaginatedResponse<T> = {
  data: T[];
  hasNextPage: boolean;
  limit: number;
  page: number;
  totalCount: number;
};
