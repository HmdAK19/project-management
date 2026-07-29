import type { AxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { updateBoard } from "@features/boards/services";
import type {
  BoardListResponse,
  UpdateBoardRequest,
} from "@features/boards/types";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";

export const useUpdateBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = boardKeys.list(projectId);

  return useMutation({
    mutationFn: (data: UpdateBoardRequest) => updateBoard(data),
    onMutate: (variables) =>
      optimisticUpdate<
        BoardListResponse,
        UpdateBoardRequest,
        UpdateBoardRequest
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (response, data) =>
          response
            ? {
                ...response,
                boards: response.boards.map((board) =>
                  board.id === data.id
                    ? {
                        ...board,
                        ...data,
                        updatedAt: new Date().toISOString(),
                      }
                    : board,
                ),
              }
            : response,
      }),
    onSuccess: async (data, variables) => {
      await handleSuccess<void, UpdateBoardRequest>(queryClient, {
        invalidate: [queryKey, boardKeys.detail(variables.id)],
        after: () => showToast("Board updated successfully", "success"),
      })(data, variables);
    },
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        (error.response?.data as string) || "Failed to update board",
        "error",
      );
    },
  });
};
