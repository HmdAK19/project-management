import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import type { Board } from "@features/boards";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { assignTask } from "../services";
import type { Task } from "../types";
import { getTaskErrorMessage, taskMessage, useTaskCache } from "./taskMutationUtils";

type AssignTaskVariables = {
  columnId: string;
  taskId: string;
  assigneeId: string | null;
};

export const useAssignTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } = useTaskCache(
    projectId,
    boardId,
  );

  return useMutation({
    mutationFn: ({ columnId, taskId, assigneeId }: AssignTaskVariables) =>
      assignTask(projectId, boardId, columnId, taskId, assigneeId),
    onMutate: (variables) =>
      optimisticUpdate<Board, AssignTaskVariables, AssignTaskVariables>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (board, { taskId, assigneeId }) =>
          board
            ? {
                ...board,
                columns: board.columns.map((column) => ({
                  ...column,
                  tasks: column.tasks.map((task) =>
                    task.id === taskId
                      ? { ...task, assigneeId: assigneeId ?? undefined }
                      : task,
                  ),
                })),
              }
            : board,
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getTaskErrorMessage(error, taskMessage("notifications.assignFailed")), "error");
    },
    onSuccess: async (task: Task, variables) => {
      queryClient.setQueryData<Board>(queryKey, (board) =>
        board
          ? {
              ...board,
              columns: board.columns.map((column) => ({
                ...column,
                tasks: column.tasks.map((item) =>
                  item.id === task.id ? task : item,
                ),
              })),
            }
          : board,
      );
      await handleSuccess<Task, AssignTaskVariables>(queryClient, {
        invalidate,
        after: () => showToast(taskMessage("notifications.assigned"), "success"),
      })(task, variables);
    },
  });
};
