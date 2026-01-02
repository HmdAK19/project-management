import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Column,
  UpdateColumnRequest,
  CreateColumnResponse,
  GetColumnsResponse,
} from "@features/columns/types";
import { updateColumn } from "@features/columns/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@/shared/api/react-query";

export const useUpdateColumn = (
  projectId: string | undefined,
  boardId: string | undefined
) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: UpdateColumnRequest) =>
    optimisticUpdate<Column, Column, UpdateColumnRequest>({
      queryKey: ["columns", variables.projectId, variables.boardId],
      queryClient,
      variables,
      buildOptimisticItem: ({ data, columnId, boardId }) => {
        return {
          id: columnId,
          name: data.name,
          boardId,
        } as Column;
      },
      updateCache: (old, optimisticColumn) => {
        if (!old) return old;

        return old.map((col) => {
          if (col.id !== optimisticColumn.id) return col;
          return { ...col, ...optimisticColumn };
        });
      },
    });

  return useMutation<CreateColumnResponse, ApiError, UpdateColumnRequest>({
    mutationFn: updateColumn,
    onMutate: handleOptimisticUpdate,
    onError: rollback<GetColumnsResponse>(queryClient, [
      "columns",
      projectId,
      boardId,
    ]),
    onSuccess: handleSuccess<CreateColumnResponse, UpdateColumnRequest>(
      queryClient,
      {
        invalidate: [["columns", projectId, boardId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
