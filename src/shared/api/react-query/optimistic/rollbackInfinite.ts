import { QueryClient, type InfiniteData } from "@tanstack/react-query";

export type RollbackContext<TPage> = {
  previous: InfiniteData<TPage> | undefined;
};

export const rollbackInfinite =
  <TPage>(queryClient: QueryClient, queryKey: unknown[]) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TPage>;

    if (ctx?.previous) {
      queryClient.setQueryData(queryKey, ctx.previous);
    }
  };
