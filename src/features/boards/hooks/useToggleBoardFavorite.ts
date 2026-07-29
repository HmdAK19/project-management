import type { AxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { toggleBoardFavorite } from "@features/boards/services";
import type { Board } from "@features/boards/types";
import { useToast } from "@shared/hooks/useToast";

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
        (error.response?.data as string) || "Failed to update favorite",
        "error",
      );
    },
  });
};

/** @deprecated Use useToggleBoardFavorite instead. */
export const useToggleFavorite = useToggleBoardFavorite;
