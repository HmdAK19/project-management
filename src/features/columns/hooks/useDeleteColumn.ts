import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Column,
  DeleteColumnRequest,
  DeleteColumnResponse,
  GetColumnsResponse,
} from "@features/columns/types";
import { deleteColumn } from "@features/columns/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@/shared/api/react-query";

export const useDeleteColumn = (
  projectId: string | undefined,
  boardId: string | undefined
) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: DeleteColumnRequest) =>
    optimisticUpdate<Column, Column, DeleteColumnRequest>({
      queryKey: ["columns", variables.projectId, variables.boardId],
      queryClient,
      variables,
      buildOptimisticItem: ({ boardId, columnId }) => {
        return {
          id: columnId,
          name: "",
          boardId,
        } as Column;
      },
      updateCache: (old, optimisticColumn) => {
        if (!old) return old;

        return old.filter((col) => col.id !== optimisticColumn.id);
      },
    });

  return useMutation<DeleteColumnResponse, ApiError, DeleteColumnRequest>({
    mutationFn: deleteColumn,
    onMutate: handleOptimisticUpdate,
    onError: rollback<GetColumnsResponse>(queryClient, [
      "columns",
      projectId,
      boardId,
    ]),
    onSuccess: handleSuccess<DeleteColumnResponse, DeleteColumnRequest>(
      queryClient,
      {
        invalidate: [["columns", projectId, boardId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
