import { QueryClient } from "@tanstack/react-query";

type RollbackContext<TItem> = {
  previous: TItem[] | undefined;
};

export const rollback =
  <TItem>(queryClient: QueryClient, queryKey: unknown[]) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const ctx = context as RollbackContext<TItem>;

    if (ctx?.previous) {
      queryClient.setQueryData<TItem[]>(queryKey, ctx.previous);
    }
  };
