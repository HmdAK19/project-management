import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Task,
  DeleteTaskRequest,
  DeleteTaskResponse,
} from "@features/tasks/types";
import { deleteTask } from "@features/tasks/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@/shared/api/react-query";
import type { Column, GetColumnsResponse } from "@/features/columns/types";

export const useDeleteTask = (projectId?: string, boardId?: string) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: DeleteTaskRequest) =>
    optimisticUpdate<Column, DeleteTaskResponse, DeleteTaskRequest>({
      queryKey: ["columns", variables.projectId, variables.boardId],
      queryClient,
      variables,
      buildOptimisticItem: ({ columnId, taskId }) => {
        return {
          id: taskId,
          title: "",
          columnId,
        } as Task;
      },
      updateCache: (columns, optimisticTask) =>
        columns?.map((column) => ({
          ...column,
          tasks: column.tasks.filter((task) => task.id !== optimisticTask.id),
        })),
    });

  return useMutation<DeleteTaskResponse, ApiError, DeleteTaskRequest>({
    mutationFn: deleteTask,
    onMutate: handleOptimisticUpdate,
    onError: rollback<GetColumnsResponse>(queryClient, [
      "columns",
      projectId,
      boardId,
    ]),
    onSuccess: handleSuccess<DeleteTaskResponse, DeleteTaskRequest>(
      queryClient,
      {
        invalidate: [["columns", projectId, boardId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
