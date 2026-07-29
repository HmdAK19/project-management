import type { AxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { reorderBoardTasks } from "@features/tasks/domain";
import { moveTask } from "@features/tasks/services";
import type { MoveTaskRequest } from "@features/tasks/types";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";
import { getTaskErrorMessage, useTaskCache } from "./taskMutationUtils";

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
      showToast(getTaskErrorMessage(error, "Failed to move task"), "error");
    },
    onSuccess: handleSuccess<void, MoveTaskRequest>(queryClient, {
      invalidate: [queryKey],
    }),
  });
};
