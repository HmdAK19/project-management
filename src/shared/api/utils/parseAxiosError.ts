import { API_ERROR_TYPE } from "@shared/api/constants";
import { CLIENT_ERROR_CODES } from "@shared/api/errors";
import type { ApiAxiosError, ApiError, ApiErrorType } from "@shared/api/types";
import { isApiError } from "@shared/api/utils/typeGuards/isApiError";

export const parseAxiosError = (error: unknown): ApiError => {
  if (isApiError(error)) return error;

  const timestamp = new Date().toISOString();

  if (!error || typeof error !== "object") {
    return {
      type: API_ERROR_TYPE.UNKNOWN,
      code: CLIENT_ERROR_CODES.UNKNOWN_ERROR,
      message: "Unexpected error occurred.",
      timestamp,
    };
  }

  const axiosError = error as ApiAxiosError;

  if (axiosError.code === "ERR_NETWORK") {
    return {
      type: API_ERROR_TYPE.NETWORK,
      code: CLIENT_ERROR_CODES.NETWORK_ERROR,
      message: "Network error.",
      timestamp,
    };
  }
  if (axiosError.code === "ECONNABORTED" || axiosError.code === "ETIMEDOUT") {
    return {
      type: API_ERROR_TYPE.TIMEOUT,
      code: CLIENT_ERROR_CODES.REQUEST_TIMEOUT,
      message: "Request timed out.",
      timestamp,
    };
  }

  const status = axiosError.response?.status;
  const response = axiosError.response?.data;
  const backendError = response?.error ?? response;

  return {
    type: getErrorType(status),
    code: backendError?.code ?? null,
    message:
      backendError?.message ??
      axiosError.message ??
      "Unexpected error occurred.",
    details: backendError?.details,
    params: backendError?.params,
    fields: backendError?.fields,
    status,
    originalError: axiosError,
    timestamp,
  };
};

const getErrorType = (status?: number): ApiErrorType => {
  if (!status) return API_ERROR_TYPE.UNKNOWN;
  if (status === 401 || status === 403) return API_ERROR_TYPE.AUTH;
  if (status === 404) return API_ERROR_TYPE.NOT_FOUND;
  if (status === 409 || status === 422 || status === 400) {
    return API_ERROR_TYPE.VALIDATION;
  }
  if (status >= 500) return API_ERROR_TYPE.SERVER;
  return API_ERROR_TYPE.UNKNOWN;
};
