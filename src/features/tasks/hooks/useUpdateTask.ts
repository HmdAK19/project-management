import type { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { updateTask } from "@features/tasks/services";
import type { UpdateTaskRequest } from "@features/tasks/types";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";
import { getTaskErrorMessage, useTaskCache } from "./taskMutationUtils";

export const useUpdateTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } = useTaskCache(
    projectId,
    boardId,
  );

  return useMutation({
    mutationFn: updateTask,
    onMutate: (variables) =>
      optimisticUpdate<Board, UpdateTaskRequest, UpdateTaskRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (board, input) =>
          board
            ? {
                ...board,
                columns: board.columns.map((column) => ({
                  ...column,
                  tasks: column.tasks.map((task) =>
                    task.id === input.id
                      ? {
                          ...task,
                          ...input,
                          updatedAt: new Date().toISOString(),
                        }
                      : task,
                  ),
                })),
              }
            : board,
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getTaskErrorMessage(error, "Failed to update task"), "error");
    },
    onSuccess: handleSuccess<void, UpdateTaskRequest>(queryClient, {
      invalidate,
      after: () => showToast("Task updated successfully", "success"),
    }),
  });
};
