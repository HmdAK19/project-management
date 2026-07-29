import type { AxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { deleteBoard } from "@features/boards/services";
import type { BoardListResponse } from "@features/boards/types";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";

export const useDeleteBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = boardKeys.list(projectId);

  return useMutation({
    mutationFn: (boardId: string) => deleteBoard(boardId),
    onMutate: (boardId) =>
      optimisticUpdate<BoardListResponse, string, string>({
        queryClient,
        queryKey,
        variables: boardId,
        buildOptimisticItem: (id) => id,
        updateCache: (response, deletedBoardId) =>
          response
            ? {
                ...response,
                boards: response.boards.filter(
                  (board) => board.id !== deletedBoardId,
                ),
                total: Math.max(0, response.total - 1),
              }
            : response,
      }),
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: (boardId) => {
        queryClient.removeQueries({ queryKey: boardKeys.detail(boardId) });
        showToast("Board deleted successfully", "success");
      },
    }),
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        (error.response?.data as string) || "Failed to delete board",
        "error",
      );
    },
  });
};
