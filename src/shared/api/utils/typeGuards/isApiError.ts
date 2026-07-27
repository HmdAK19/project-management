import { type ApiError } from "@shared/api/types";

export function isApiError(error: unknown): error is ApiError {
  if (typeof error !== "object" || error === null) return false;

  const e = error as Partial<ApiError>;

  if (
    typeof e.message !== "string" ||
    typeof e.type !== "string" ||
    typeof e.timestamp !== "string"
  )
    return false;

  if (e.code != null && typeof e.code !== "string") return false;
  if (e.status != null && typeof e.status !== "number") return false;
  if (e.params != null && typeof e.params !== "object") return false;
  if (e.fields != null && !Array.isArray(e.fields)) return false;
  if (e.details != null && typeof e.details !== "object") return false;
  if (e.originalError != null && typeof e.originalError !== "object")
    return false;

  return true;
}
