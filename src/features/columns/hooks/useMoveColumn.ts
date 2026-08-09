import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { optimisticUpdate } from "@shared/api/react-query";

import { reorderColumns } from "../domain";
import { moveColumn } from "../services";
import type { Column, MoveColumnRequest } from "../types";
import { columnMessage, useColumnMutation } from "./columnMutationUtils";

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
    onError: onError(columnMessage("moveFailed")),
    onSuccess: onSuccess<Column[], MoveColumnRequest>(),
  });
};
