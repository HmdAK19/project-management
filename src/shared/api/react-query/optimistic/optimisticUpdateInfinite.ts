import {
  type InfiniteData,
  type QueryClient,
  type QueryKey,
} from "@tanstack/react-query";

type OptimisticParams<TPageData, TOptimisticItem, TVariables> = {
  queryKey: QueryKey;
  queryClient: QueryClient;
  variables: TVariables;
  buildOptimisticItem: (variables: TVariables) => TOptimisticItem;
  updateCache: (
    old: InfiniteData<TPageData> | undefined,
    optimisticItem: TOptimisticItem,
  ) => InfiniteData<TPageData> | undefined;
};

type OptimisticUpdateContext<TPageData> = {
  previous: InfiniteData<TPageData> | undefined;
};

export const optimisticUpdateInfinite = async <
  TPageData,
  TOptimisticItem,
  TVariables,
>({
  queryKey,
  queryClient,
  variables,
  buildOptimisticItem,
  updateCache,
}: OptimisticParams<TPageData, TOptimisticItem, TVariables>): Promise<
  OptimisticUpdateContext<TPageData>
> => {
  await queryClient.cancelQueries({ queryKey });

  const previous = queryClient.getQueryData<InfiniteData<TPageData>>(queryKey);
  const optimisticItem = buildOptimisticItem(variables);
  queryClient.setQueryData<InfiniteData<TPageData>>(queryKey, (old) =>
    updateCache(old, optimisticItem),
  );

  return { previous };
};
