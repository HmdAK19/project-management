import { type QueryClient, type QueryKey } from "@tanstack/react-query";

type OptimisticParams<TCacheData, TOptimisticValue, TVariables> = {
  queryKey: QueryKey;
  queryClient: QueryClient;
  variables: TVariables;
  buildOptimisticItem: (variables: TVariables) => TOptimisticValue;
  updateCache: (
    old: TCacheData | undefined,
    optimisticValue: TOptimisticValue,
  ) => TCacheData | undefined;
};

export type OptimisticUpdateContext<TCacheData> = {
  previous: TCacheData | undefined;
};

export const optimisticUpdate = async <
  TCacheData,
  TOptimisticValue,
  TVariables,
>({
  queryKey,
  queryClient,
  variables,
  buildOptimisticItem,
  updateCache,
}: OptimisticParams<TCacheData, TOptimisticValue, TVariables>): Promise<
  OptimisticUpdateContext<TCacheData>
> => {
  await queryClient.cancelQueries({ queryKey });

  const previous = queryClient.getQueryData<TCacheData>(queryKey);
  const optimisticValue = buildOptimisticItem(variables);
  queryClient.setQueryData<TCacheData>(queryKey, (old) =>
    updateCache(old, optimisticValue),
  );

  return { previous };
};
