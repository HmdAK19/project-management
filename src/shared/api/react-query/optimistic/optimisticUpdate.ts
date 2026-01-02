import { type QueryClient, type QueryKey } from "@tanstack/react-query";

type OptimisticParams<TItem, TVariables> = {
  queryKey: QueryKey;
  queryClient: QueryClient;
  variables: TVariables;
  buildOptimisticItem: (variables: TVariables) => TItem;
  updateCache: (
    old: TItem[] | undefined,
    optimisticItem: TItem
  ) => TItem[] | undefined;
};

type OptimisticUpdateContext<TItem> = {
  previous?: TItem[] | undefined;
};

export const optimisticUpdate = async <TItem, TVariables>({
  queryKey,
  queryClient,
  variables,
  buildOptimisticItem,
  updateCache,
}: OptimisticParams<TItem, TVariables>): Promise<
  OptimisticUpdateContext<TItem>
> => {
  await queryClient.cancelQueries({ queryKey });

  const previous = queryClient.getQueryData<TItem[]>(queryKey);

  const optimisticItem = buildOptimisticItem(variables);

  queryClient.setQueryData<TItem[]>(queryKey, (old) =>
    updateCache(old, optimisticItem)
  );

  return { previous };
};
