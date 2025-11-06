import type { ApiError } from "@shared/api/types";
import { useEffect, useRef } from "react";
import { useToast } from "@shared/hooks/useToast";

export const useApiError = (error?: ApiError | null) => {
  const { showToast } = useToast();
  const lastErrorRef = useRef<string | null>(null);

  useEffect(() => {
    if (error && error.timestamp !== lastErrorRef.current) {
      showToast(error.message, "error");
      lastErrorRef.current = error.timestamp;
    }
  }, [error, showToast]);
};
