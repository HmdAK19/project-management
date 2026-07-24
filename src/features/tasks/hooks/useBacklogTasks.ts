import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { taskKeys } from "@features/tasks/api";
import { getBacklogTasks } from "@features/tasks/services";
import type { BacklogTasksOptions } from "@features/tasks/types";

export const useBacklogTasks = (
  projectId: string,
  { loadAll = false }: BacklogTasksOptions = {},
) => {
  const query = useInfiniteQuery({
    queryKey: taskKeys.backlog(projectId),
    queryFn: ({ pageParam }) => getBacklogTasks(projectId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (page) =>
      page.hasNextPage ? page.page + 1 : undefined,
    enabled: Boolean(projectId),
  });
  const { fetchNextPage, hasNextPage, isFetchingNextPage } = query;

  useEffect(() => {
    if (loadAll && hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, loadAll]);

  return query;
};
