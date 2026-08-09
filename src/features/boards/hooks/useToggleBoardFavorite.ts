import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { useToast } from "@shared/hooks";

import { boardKeys } from "../api";
import { toggleBoardFavorite } from "../services";
import type { Board } from "../types";
import { boardMessage } from "./boardMutationMessages";

export const useToggleBoardFavorite = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (boardId: string) => toggleBoardFavorite(boardId),
    onSuccess: (favorite) => {
      queryClient.setQueryData<Board>(boardKeys.detail(favorite.id), (board) =>
        board ? { ...board, isFavorite: favorite.isFavorite } : board,
      );
      queryClient.invalidateQueries({ queryKey: boardKeys.list(projectId) });
    },
    onError: (error: AxiosError) => {
      showToast(
        (error.response?.data as string) || boardMessage("favoriteFailed"),
        "error",
      );
    },
  });
};

/** @deprecated Use useToggleBoardFavorite instead. */
export const useToggleFavorite = useToggleBoardFavorite;
