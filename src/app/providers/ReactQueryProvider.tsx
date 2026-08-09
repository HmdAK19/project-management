import type { ReactNode } from "react";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { translateApiError } from "@shared/api/errors";
import type { ApiError } from "@shared/api/types";
import { toastBridge } from "@shared/hooks";
import { useToast } from "@shared/hooks";

import i18n from "../i18n/config";
import { NAMESPACES } from "../i18n/namespaces";

const getLocalizedErrorMessage = (error: unknown) =>
  translateApiError(
    i18n.getFixedT(i18n.language, NAMESPACES.common),
    error as ApiError,
  );

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error: unknown) => {
      toastBridge.error(getLocalizedErrorMessage(error));
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _onMutateResult, mutation) => {
      if (mutation.options.meta?.suppressGlobalErrorToast) return;

      toastBridge.error(getLocalizedErrorMessage(error));
    },
  }),
});

export function ReactQueryProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast();
  toastBridge.set(showToast);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {import.meta.env.MODE === "development" && (
        <ReactQueryDevtools initialIsOpen={false} position="bottom" />
      )}
    </QueryClientProvider>
  );
}
