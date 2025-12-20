import {
  type InfiniteData,
  type QueryClient,
  type QueryKey,
} from "@tanstack/react-query";

export type OptimisticParams<TPage, TItem, TVariables> = {
  queryKey: QueryKey;
  queryClient: QueryClient;
  variables: TVariables;
  buildOptimisticItem: (variables: TVariables) => TItem;
  updateCache: (
    old: InfiniteData<TPage> | undefined,
    optimisticItem: TItem
  ) => InfiniteData<TPage> | undefined;
};

export type OptimisticUpdateContext<TPage> = {
  previous?: InfiniteData<TPage> | undefined;
};

export const optimisticUpdate = async <TPage, TItem, TVariables>({
  queryKey,
  queryClient,
  variables,
  buildOptimisticItem,
  updateCache,
}: OptimisticParams<TPage, TItem, TVariables>): Promise<
  OptimisticUpdateContext<TPage>
> => {
  await queryClient.cancelQueries({ queryKey });

  const previous = queryClient.getQueryData<InfiniteData<TPage>>(queryKey);

  const optimisticItem = buildOptimisticItem(variables);

  queryClient.setQueryData<InfiniteData<TPage>>(queryKey, (old) =>
    updateCache(old, optimisticItem)
  );

  return { previous };
};
