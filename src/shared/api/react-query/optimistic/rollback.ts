import type { QueryClient, QueryKey } from "@tanstack/react-query";

type RollbackContext<TCacheData> = {
  previous: TCacheData | undefined;
};

export const rollback =
  <TCacheData>(queryClient: QueryClient, queryKey: QueryKey) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TCacheData> | undefined;

    if (ctx && ctx.previous !== undefined) {
      queryClient.setQueryData<TCacheData>(queryKey, ctx.previous);
    }
  };
