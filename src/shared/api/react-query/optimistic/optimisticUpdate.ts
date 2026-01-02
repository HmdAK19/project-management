import { type QueryClient, type QueryKey } from "@tanstack/react-query";

type OptimisticParams<TCacheItem, TOptimisticItem, TVariables> = {
  queryKey: QueryKey;
  queryClient: QueryClient;
  variables: TVariables;
  buildOptimisticItem: (variables: TVariables) => TOptimisticItem;
  updateCache: (
    old: TCacheItem[] | undefined,
    optimisticItem: TOptimisticItem
  ) => TCacheItem[] | undefined;
};

type OptimisticUpdateContext<TCacheItem> = {
  previous?: TCacheItem[] | undefined;
};

export const optimisticUpdate = async <TCacheItem, TOptimisticItem, TVariables>({
  queryKey,
  queryClient,
  variables,
  buildOptimisticItem,
  updateCache,
}: OptimisticParams<TCacheItem, TOptimisticItem, TVariables>): Promise<
  OptimisticUpdateContext<TCacheItem>
> => {
  await queryClient.cancelQueries({ queryKey });

  const previous = queryClient.getQueryData<TCacheItem[]>(queryKey);
  const optimisticItem = buildOptimisticItem(variables);
  queryClient.setQueryData<TCacheItem[]>(queryKey, (old) =>
    updateCache(old, optimisticItem)
  );

  return { previous };
};
