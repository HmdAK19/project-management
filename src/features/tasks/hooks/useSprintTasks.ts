import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";

import { useToast } from "@shared/hooks/useToast";
import { sprintKeys } from "@features/sprints/api";
import { taskKeys } from "@features/tasks/api";
import {
  bulkMoveTasksToSprint,
  createSprintTask,
  deleteSprintTask,
  getBacklogTasks,
  moveTaskToSprint,
  updateSprintTask,
} from "@features/tasks/services";
import type { SprintTaskPayload, UpdateSprintTaskPayload } from "@features/tasks/types";

const message = (error: unknown, fallback: string) => error instanceof Error ? error.message : fallback;
const useInvalidation = (projectId: string) => {
  const client = useQueryClient();
  return () => Promise.all([
    client.invalidateQueries({ queryKey: sprintKeys.list(projectId) }),
    client.invalidateQueries({ queryKey: taskKeys.backlog(projectId) }),
  ]);
};

export const useBacklogTasks = (
  projectId: string,
  options: { loadAll?: boolean } = {},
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
    if (
      options.loadAll &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      void fetchNextPage();
    }
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    options.loadAll,
  ]);

  return query;
};
export const useCreateSprintTask = (projectId: string) => {
  const { showToast } = useToast(); const invalidate = useInvalidation(projectId);
  return useMutation({ mutationFn: (payload: SprintTaskPayload) => createSprintTask(payload), onSuccess: async () => { await invalidate(); showToast("Task added to sprint", "success"); }, onError: (error) => showToast(message(error, "Failed to create task"), "error") });
};
export const useUpdateSprintTask = (projectId: string) => {
  const { showToast } = useToast(); const invalidate = useInvalidation(projectId);
  return useMutation({ mutationFn: (payload: UpdateSprintTaskPayload) => updateSprintTask(payload), onSuccess: async () => { await invalidate(); showToast("Task updated", "success"); }, onError: (error) => showToast(message(error, "Failed to update task"), "error") });
};
export const useMoveTaskToSprint = (projectId: string) => {
  const { showToast } = useToast(); const invalidate = useInvalidation(projectId);
  return useMutation({ mutationFn: ({ taskId, sprintId }: { taskId: string; sprintId?: string }) => moveTaskToSprint(taskId, sprintId), onSuccess: async () => { await invalidate(); showToast("Task moved", "success"); }, onError: (error) => showToast(message(error, "Failed to move task"), "error") });
};
export const useBulkMoveTasksToSprint = (projectId: string) => {
  const { showToast } = useToast(); const invalidate = useInvalidation(projectId);
  return useMutation({ mutationFn: ({ taskIds, sprintId }: { taskIds: string[]; sprintId?: string }) => bulkMoveTasksToSprint(projectId, taskIds, sprintId), onSuccess: async () => { await invalidate(); showToast("Selected tasks were planned", "success"); }, onError: (error) => showToast(message(error, "Failed to plan selected tasks"), "error") });
};
export const useDeleteSprintTask = (projectId: string) => {
  const { showToast } = useToast(); const invalidate = useInvalidation(projectId);
  return useMutation({ mutationFn: deleteSprintTask, onSuccess: async () => { await invalidate(); showToast("Task deleted", "success"); }, onError: (error) => showToast(message(error, "Failed to delete task"), "error") });
};
