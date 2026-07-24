import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";
import { sprintKeys } from "@features/sprints/api/queryKeys";
import { taskKeys } from "@features/tasks/api/queryKeys";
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

export const useBacklogTasks = (projectId: string) => useQuery({ queryKey: taskKeys.backlog(projectId), queryFn: () => getBacklogTasks(projectId), enabled: Boolean(projectId) });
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
