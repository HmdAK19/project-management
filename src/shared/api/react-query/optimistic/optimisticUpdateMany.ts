import type { QueryClient, QueryKey } from "@tanstack/react-query";

export type OptimisticCacheUpdate<TCacheData> = {
  queryKey: QueryKey;
  updateCache: (old: TCacheData | undefined) => TCacheData | undefined;
};

type AnyOptimisticCacheUpdate = OptimisticCacheUpdate<unknown>;

export type OptimisticUpdateManyContext = {
  snapshots: ReadonlyArray<{
    queryKey: QueryKey;
    previous: unknown;
  }>;
};

export const cacheUpdate = <TCacheData>(
  update: OptimisticCacheUpdate<TCacheData>,
): AnyOptimisticCacheUpdate => update as AnyOptimisticCacheUpdate;

export const optimisticUpdateMany = async (
  queryClient: QueryClient,
  updates: readonly AnyOptimisticCacheUpdate[],
): Promise<OptimisticUpdateManyContext> => {
  await Promise.all(
    updates.map(({ queryKey }) => queryClient.cancelQueries({ queryKey })),
  );

  const snapshots = updates.map(({ queryKey }) => ({
    queryKey,
    previous: queryClient.getQueryData(queryKey),
  }));

  updates.forEach(({ queryKey, updateCache }) => {
    queryClient.setQueryData(queryKey, updateCache);
  });

  return { snapshots };
};
