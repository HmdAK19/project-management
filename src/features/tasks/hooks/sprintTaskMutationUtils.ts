import { useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints/api";
import { taskKeys } from "@features/tasks/api";

export const getSprintTaskErrorMessage = (
  error: unknown,
  fallback: string,
) => (error instanceof Error ? error.message : fallback);

export const useSprintTaskInvalidation = (projectId: string) => {
  const queryClient = useQueryClient();

  return () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: sprintKeys.list(projectId),
      }),
      queryClient.invalidateQueries({
        queryKey: taskKeys.backlog(projectId),
      }),
    ]);
};
