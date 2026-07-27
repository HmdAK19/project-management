import { useEffect, useMemo } from "react";
import type {
  FieldPath,
  FieldValues,
  UseFormClearErrors,
  UseFormSetError,
} from "react-hook-form";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { ApiError } from "@shared/api/types";
import {
  translateApiError,
  translateApiFieldError,
} from "@shared/api/errors";

interface UseAuthFormErrorOptions<TFields extends FieldValues> {
  error?: ApiError | null;
  fields: readonly FieldPath<TFields>[];
  setError: UseFormSetError<TFields>;
  clearErrors: UseFormClearErrors<TFields>;
}

export const useAuthFormError = <TFields extends FieldValues>({
  error,
  fields,
  setError,
  clearErrors,
}: UseAuthFormErrorOptions<TFields>) => {
  const { t } = useTranslation(NAMESPACES.common);
  const fieldSet = useMemo(() => new Set<string>(fields), [fields]);

  useEffect(() => {
    clearErrors([...fields]);
    if (!error?.fields?.length) return;

    error.fields.forEach((fieldError) => {
      if (!fieldSet.has(fieldError.field)) return;

      setError(fieldError.field as FieldPath<TFields>, {
        type: "server",
        message: translateApiFieldError(t, fieldError),
      });
    });
  }, [clearErrors, error, fieldSet, fields, setError, t]);

  const hasSupportedFieldError = error?.fields?.some((fieldError) =>
    fieldSet.has(fieldError.field),
  );

  return error && !hasSupportedFieldError
    ? translateApiError(t, error)
    : undefined;
};
