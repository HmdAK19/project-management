import type {
  InfiniteData,
  QueryClient,
  QueryKey,
} from "@tanstack/react-query";

export type RollbackContext<TPageData> = {
  previous: InfiniteData<TPageData> | undefined;
};

export const rollbackInfinite =
  <TPageData>(queryClient: QueryClient, queryKey: QueryKey) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TPageData> | undefined;

    if (ctx && ctx.previous !== undefined) {
      queryClient.setQueryData(queryKey, ctx.previous);
    }
  };
