import { QueryClient, type InfiniteData, type QueryKey } from "@tanstack/react-query";

export type RollbackContext<TPageData> = {
  previous: InfiniteData<TPageData> | undefined;
};

export const rollbackInfinite =
  <TPageData>(queryClient: QueryClient, queryKey: QueryKey) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TPageData>;

    if (ctx?.previous) {
      queryClient.setQueryData(queryKey, ctx.previous);
    }
  };
