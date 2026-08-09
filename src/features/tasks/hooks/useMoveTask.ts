import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import type { Board } from "@features/boards";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { reorderBoardTasks } from "../domain";
import { moveTask } from "../services";
import type { MoveTaskRequest } from "../types";
import { getTaskErrorMessage, taskMessage, useTaskCache } from "./taskMutationUtils";

export const useMoveTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { queryClient, queryKey } = useTaskCache(projectId, boardId);

  return useMutation({
    mutationFn: moveTask,
    onMutate: (variables) =>
      optimisticUpdate<Board, MoveTaskRequest, MoveTaskRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (board, input) =>
          board ? reorderBoardTasks(board, input) : board,
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getTaskErrorMessage(error, taskMessage("notifications.moveFailed")), "error");
    },
    onSuccess: handleSuccess<void, MoveTaskRequest>(queryClient, {
      invalidate: [queryKey],
    }),
  });
};
