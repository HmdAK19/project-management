import { useMutation } from "@tanstack/react-query";

import type { Board } from "@features/boards/types";
import { createColumn } from "@features/columns/services";
import type { Column, CreateColumnRequest } from "@features/columns/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useColumnMutation } from "./columnMutationUtils";

export const useCreateColumn = (projectId: string, boardId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useColumnMutation(projectId, boardId);

  return useMutation({
    mutationFn: createColumn,
    onMutate: (variables) =>
      optimisticUpdate<Board, Column, CreateColumnRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => {
          const now = new Date().toISOString();
          return {
            ...input,
            id: `optimistic-${crypto.randomUUID()}`,
            status: "todo",
            order:
              queryClient.getQueryData<Board>(queryKey)?.columns.length ?? 0,
            tasks: [],
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (board, column) =>
          board
            ? { ...board, columns: [...board.columns, column] }
            : board,
      }),
    onError: onError("Failed to create column"),
    onSuccess: onSuccess<Column, CreateColumnRequest>(
      "Column created successfully",
    ),
  });
};
