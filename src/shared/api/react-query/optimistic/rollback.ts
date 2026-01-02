import { QueryClient, type QueryKey } from "@tanstack/react-query";

type RollbackContext<TCacheItem> = {
  previous: TCacheItem[] | undefined;
};

export const rollback =
  <TCacheItem>(queryClient: QueryClient, queryKey: QueryKey) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TCacheItem>;

    if (ctx?.previous) {
      queryClient.setQueryData<TCacheItem[]>(queryKey, ctx.previous);
    }
  };
