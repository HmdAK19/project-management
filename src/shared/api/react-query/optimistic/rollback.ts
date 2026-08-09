import type { QueryClient, QueryKey } from "@tanstack/react-query";

type RollbackContext<TCacheData> = {
  previous: TCacheData | undefined;
};

export const rollback =
  <TCacheData>(queryClient: QueryClient, queryKey: QueryKey) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TCacheData> | undefined;

    if (!ctx) return;

    if (ctx.previous === undefined) {
      queryClient.removeQueries({ queryKey, exact: true });
      return;
    }

    queryClient.setQueryData<TCacheData>(queryKey, ctx.previous);
  };
