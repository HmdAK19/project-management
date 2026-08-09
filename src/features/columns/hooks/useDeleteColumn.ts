import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { optimisticUpdate } from "@shared/api/react-query";

import { deleteColumn } from "../services";
import { columnMessage, useColumnMutation } from "./columnMutationUtils";

export const useDeleteColumn = (projectId: string, boardId: string) => {
  const { onError, onSuccess, queryClient, queryKey } = useColumnMutation(
    projectId,
    boardId,
  );

  return useMutation({
    mutationFn: (columnId: string) =>
      deleteColumn(projectId, boardId, columnId),
    onMutate: (variables) =>
      optimisticUpdate<Board, string, string>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (id) => id,
        updateCache: (board, deletedColumnId) =>
          board
            ? {
                ...board,
                columns: board.columns.filter(
                  ({ id }) => id !== deletedColumnId,
                ),
              }
            : board,
      }),
    onError: onError(columnMessage("deleteFailed")),
    onSuccess: onSuccess<void, string>(columnMessage("deleted")),
  });
};
