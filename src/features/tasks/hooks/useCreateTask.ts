import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Task,
  CreateTaskRequest,
  CreateTaskResponse,
} from "@features/tasks/types";
import { createTask } from "@features/tasks/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@/shared/api/react-query";
import type { Column, GetColumnsResponse } from "@/features/columns/types";

export const useCreateTask = (projectId?: string, boardId?: string) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: CreateTaskRequest) =>
    optimisticUpdate<Column, CreateTaskResponse, CreateTaskRequest>({
      queryKey: ["columns", variables.projectId, variables.boardId],
      queryClient,
      variables,
      buildOptimisticItem: ({ data, columnId }) => {
        const now = new Date().toISOString();
        return {
          id: `temp-${now}`,
          title: data.title,
          columnId,
        } as Task;
      },
      updateCache: (columns, optimisticTask) =>
        columns?.map((column) =>
          column.id === variables.columnId
            ? {
                ...column,
                tasks: [...column.tasks, optimisticTask],
              }
            : column
        ),
    });

  return useMutation<CreateTaskResponse, ApiError, CreateTaskRequest>({
    mutationFn: createTask,
    onMutate: handleOptimisticUpdate,
    onError: rollback<GetColumnsResponse>(queryClient, [
      "columns",
      projectId,
      boardId,
    ]),
    onSuccess: handleSuccess<CreateTaskResponse, CreateTaskRequest>(
      queryClient,
      {
        invalidate: [["columns", projectId, boardId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
