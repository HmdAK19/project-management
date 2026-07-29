import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { reorderColumns } from "@features/columns/domain";
import { moveColumn } from "@features/columns/services";
import type { Column, MoveColumnRequest } from "@features/columns/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useColumnMutation } from "./columnMutationUtils";

export const useMoveColumn = (projectId: string, boardId: string) => {
  const { onError, onSuccess, queryClient, queryKey } = useColumnMutation(
    projectId,
    boardId,
  );

  return useMutation({
    mutationFn: moveColumn,
    onMutate: (variables) =>
      optimisticUpdate<Board, MoveColumnRequest, MoveColumnRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (board, input) =>
          board
            ? {
                ...board,
                columns: reorderColumns(board.columns, input),
              }
            : board,
      }),
    onError: onError("Failed to move column"),
    onSuccess: onSuccess<Column[], MoveColumnRequest>(),
  });
};
