import type { TFunction } from "i18next";

import type {
  ApiError,
  ApiErrorParams,
  ApiFieldError,
} from "@shared/api/types";

const SAFE_ERROR_CODE = /^[A-Z][A-Z0-9_]*$/;

const translationKeyFor = (code?: string | null) =>
  code && SAFE_ERROR_CODE.test(code)
    ? `errors.codes.${code}`
    : "errors.fallback";

const translate = (
  t: TFunction,
  code: string | null | undefined,
  params?: ApiErrorParams,
) => {
  const fallback = t("errors.fallback");
  return t(translationKeyFor(code), {
    ...params,
    defaultValue: fallback,
  });
};

export const translateApiError = (t: TFunction, error: ApiError) =>
  translate(t, error.code, error.params);

export const translateApiFieldError = (
  t: TFunction,
  error: ApiFieldError,
) => translate(t, error.code, error.params);

