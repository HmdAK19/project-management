import type { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { deleteTask } from "@features/tasks/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";
import { getTaskErrorMessage, useTaskCache } from "./taskMutationUtils";

type DeleteTaskVariables = { columnId: string; taskId: string };

export const useDeleteTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } = useTaskCache(
    projectId,
    boardId,
  );

  return useMutation({
    mutationFn: ({ columnId, taskId }: DeleteTaskVariables) =>
      deleteTask(projectId, boardId, columnId, taskId),
    onMutate: (variables) =>
      optimisticUpdate<Board, DeleteTaskVariables, DeleteTaskVariables>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (board, { columnId, taskId }) =>
          board
            ? {
                ...board,
                columns: board.columns.map((column) =>
                  column.id === columnId
                    ? {
                        ...column,
                        tasks: column.tasks.filter(
                          (task) => task.id !== taskId,
                        ),
                      }
                    : column,
                ),
              }
            : board,
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getTaskErrorMessage(error, "Failed to delete task"), "error");
    },
    onSuccess: handleSuccess<void, DeleteTaskVariables>(queryClient, {
      invalidate,
      after: () => showToast("Task deleted successfully", "success"),
    }),
  });
};
