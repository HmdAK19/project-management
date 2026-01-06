import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Task,
  UpdateTaskRequest,
  CreateTaskResponse,
} from "@features/tasks/types";
import { updateTask } from "@features/tasks/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@/shared/api/react-query";
import type { Column, GetColumnsResponse } from "@/features/columns/types";

export const useUpdateTask = (projectId?: string, boardId?: string) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: UpdateTaskRequest) =>
    optimisticUpdate<Column, CreateTaskResponse, UpdateTaskRequest>({
      queryKey: ["columns", variables.projectId, variables.boardId],
      queryClient,
      variables,
      buildOptimisticItem: ({ data, columnId, taskId }) => {
        return {
          id: taskId,
          title: data.title,
          columnId,
        } as Task;
      },
      updateCache: (columns, optimisticTask) =>
        columns?.map((column) => ({
          ...column,
          tasks: column.tasks.map((task) =>
            task.id === optimisticTask.id
              ? { ...task, ...optimisticTask }
              : task
          ),
        })),
    });

  return useMutation<CreateTaskResponse, ApiError, UpdateTaskRequest>({
    mutationFn: updateTask,
    onMutate: handleOptimisticUpdate,
    onError: rollback<GetColumnsResponse>(queryClient, [
      "columns",
      projectId,
      boardId,
    ]),
    onSuccess: handleSuccess<CreateTaskResponse, UpdateTaskRequest>(
      queryClient,
      {
        invalidate: [["columns", projectId, boardId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
