import type { ApiError } from "@shared/api/types";
import { useEffect, useRef } from "react";
import { useToast } from "@shared/hooks/useToast";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { translateApiError } from "@shared/api/errors";

export const useApiError = (error?: ApiError | null) => {
  const { showToast } = useToast();
  const { t } = useTranslation(NAMESPACES.common);
  const lastErrorRef = useRef<string | null>(null);

  useEffect(() => {
    if (error && error.timestamp !== lastErrorRef.current) {
      showToast(translateApiError(t, error), "error");
      lastErrorRef.current = error.timestamp;
    }
  }, [error, showToast, t]);
};
