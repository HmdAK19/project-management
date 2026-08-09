import type { QueryClient } from "@tanstack/react-query";

import type { OptimisticUpdateManyContext } from "./optimisticUpdateMany";

export const rollbackMany = (queryClient: QueryClient) =>
  (_error: unknown, _variables: unknown, context: unknown) => {
    const optimisticContext = context as
      | OptimisticUpdateManyContext
      | undefined;

    optimisticContext?.snapshots.forEach(({ queryKey, previous }) => {
      if (previous === undefined) {
        queryClient.removeQueries({ queryKey, exact: true });
      } else {
        queryClient.setQueryData(queryKey, previous);
      }
    });
  };
