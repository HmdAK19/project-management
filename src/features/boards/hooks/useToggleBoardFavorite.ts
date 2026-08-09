import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import {
  cacheUpdate,
  handleSuccess,
  optimisticUpdateMany,
  rollbackMany,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { boardKeys } from "../api";
import { toggleBoardFavorite } from "../services";
import type { Board, BoardListResponse } from "../types";
import { boardMessage } from "./boardMutationMessages";

export const useToggleBoardFavorite = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (boardId: string) => toggleBoardFavorite(boardId),
    onMutate: (boardId) => {
      const toggleFavorite = (board: Board) =>
        board.id === boardId
          ? { ...board, isFavorite: !board.isFavorite }
          : board;

      return optimisticUpdateMany(queryClient, [
        cacheUpdate<BoardListResponse>({
          queryKey: boardKeys.list(projectId),
          updateCache: (old) =>
            old
              ? { ...old, boards: old.boards.map(toggleFavorite) }
              : old,
        }),
        cacheUpdate<Board>({
          queryKey: boardKeys.detail(boardId),
          updateCache: (old) => (old ? toggleFavorite(old) : old),
        }),
      ]);
    },
    onSuccess: handleSuccess(queryClient, {
      invalidate: [boardKeys.list(projectId)],
    }),
    onError: (error: AxiosError, variables, context) => {
      rollbackMany(queryClient)(error, variables, context);
      showToast(
        (error.response?.data as string) || boardMessage("favoriteFailed"),
        "error",
      );
    },
  });
};
