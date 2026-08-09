import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { boardKeys } from "../api";
import { createBoard } from "../services";
import type { Board, BoardListResponse, CreateBoardRequest } from "../types";
import { boardMessage } from "./boardMutationMessages";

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
      after: () => showToast(boardMessage("created"), "success"),
    }),
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        (error.response?.data as string) || boardMessage("createFailed"),
        "error",
      );
    },
  });
};
