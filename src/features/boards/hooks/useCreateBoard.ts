import type { AxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { createBoard } from "@features/boards/services";
import type {
  Board,
  BoardListResponse,
  CreateBoardRequest,
} from "@features/boards/types";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";

export const useCreateBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = boardKeys.list(projectId);

  return useMutation({
    mutationFn: (data: CreateBoardRequest) => createBoard(data),
    onMutate: (data) =>
      optimisticUpdate<BoardListResponse, Board, CreateBoardRequest>({
        queryClient,
        queryKey,
        variables: data,
        buildOptimisticItem: (input) => {
          const now = new Date().toISOString();

          return {
            ...input,
            id: `optimistic-${crypto.randomUUID()}`,
            type: input.type ?? "kanban",
            columns: [],
            isFavorite: false,
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (response, board) =>
          response
            ? {
                ...response,
                boards: [...response.boards, board],
                total: response.total + 1,
              }
            : response,
      }),
    onSuccess: handleSuccess<{ id: string }, CreateBoardRequest>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Board created successfully", "success"),
    }),
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        (error.response?.data as string) || "Failed to create board",
        "error",
      );
    },
  });
};
