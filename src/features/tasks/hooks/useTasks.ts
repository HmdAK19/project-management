import { useInfiniteQuery } from "@tanstack/react-query";
import type { GetTasksResponse } from "@features/tasks/types";
import { getTasks } from "@features/tasks/services";

export const useTasks = (projectId?: string, boardId?: string, columnId?: string) => {
  const isValid = Boolean(projectId && boardId && columnId);

  return useInfiniteQuery<GetTasksResponse>({
    queryKey: ["tasks", projectId, boardId, columnId],
    queryFn: getTasks(projectId!, boardId!, columnId!),
    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: isValid,
    staleTime: 1000 * 60,
  });
};
