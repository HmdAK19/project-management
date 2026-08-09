import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import type { Board } from "@features/boards";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { createTask } from "../services";
import type { CreateTaskRequest, Task } from "../types";
import { getTaskErrorMessage, taskMessage, useTaskCache } from "./taskMutationUtils";

export const useCreateTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } = useTaskCache(
    projectId,
    boardId,
  );

  return useMutation({
    mutationFn: createTask,
    onMutate: (variables) =>
      optimisticUpdate<Board, Task, CreateTaskRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => {
          const now = new Date().toISOString();
          const column = queryClient
            .getQueryData<Board>(queryKey)
            ?.columns.find(({ id }) => id === input.columnId);
          return {
            ...input,
            id: `optimistic-${crypto.randomUUID()}`,
            priority: input.priority ?? "medium",
            order: column?.tasks.length ?? 0,
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (board, task) =>
          board
            ? {
                ...board,
                columns: board.columns.map((column) =>
                  column.id === task.columnId
                    ? { ...column, tasks: [...column.tasks, task] }
                    : column,
                ),
              }
            : board,
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getTaskErrorMessage(error, taskMessage("notifications.createFailed")), "error");
    },
    onSuccess: handleSuccess<void, CreateTaskRequest>(queryClient, {
      invalidate,
      after: () => showToast(taskMessage("notifications.created"), "success"),
    }),
  });
};
