import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards";
import { handleSuccess, optimisticUpdate } from "@shared/api/react-query";

import { columnKeys } from "../api";
import { updateColumn } from "../services";
import type { Column, UpdateColumnRequest } from "../types";
import { columnMessage, useColumnMutation } from "./columnMutationUtils";

export const useUpdateColumn = (projectId: string, boardId: string) => {
  const { invalidate, onError, queryClient, queryKey, showToast } =
    useColumnMutation(projectId, boardId);

  return useMutation({
    mutationFn: updateColumn,
    onMutate: (variables) =>
      optimisticUpdate<Board, UpdateColumnRequest, UpdateColumnRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (board, input) =>
          board
            ? {
                ...board,
                columns: board.columns.map((column) =>
                  column.id === input.id
                    ? {
                        ...column,
                        ...input,
                        updatedAt: new Date().toISOString(),
                      }
                    : column,
                ),
              }
            : board,
      }),
    onError: onError(columnMessage("updateFailed")),
    onSuccess: async (column, variables) => {
      queryClient.setQueryData<Column>(columnKeys.detail(column.id), column);
      await handleSuccess<Column, UpdateColumnRequest>(queryClient, {
        invalidate,
        after: () => showToast(columnMessage("updated"), "success"),
      })(column, variables);
    },
  });
};
