import type { ApiError } from "@/shared/api/types";
import { toastBridge } from "@/shared/hooks/toastBridge";
import { useToast } from "@/shared/hooks/useToast";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import type { ReactNode } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { i18n, NAMESPACES } from "@app/i18n";
import { translateApiError } from "@shared/api/errors";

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
