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

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error: unknown) => {
      const apiError = error as ApiError;
      const message = apiError?.message || "خطا در دریافت داده‌ها";

      toastBridge.error(message);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error: unknown) => {
      const apiError = error as ApiError;
      const message = apiError?.message || "خطا در انجام عملیات";

      toastBridge.error(message);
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
