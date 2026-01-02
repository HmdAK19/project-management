import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Column,
  CreateColumnRequest,
  CreateColumnResponse,
  GetColumnsResponse,
} from "@features/columns/types";
import { createColumn } from "@features/columns/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@/shared/api/react-query";

export const useCreateColumn = (
  projectId: string | undefined,
  boardId: string | undefined
) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: CreateColumnRequest) =>
    optimisticUpdate<Column, Column, CreateColumnRequest>({
      queryKey: ["columns", variables.projectId, variables.boardId],
      queryClient,
      variables,
      buildOptimisticItem: ({ data, boardId }) => {
        const now = new Date().toISOString();
        return {
          id: `temp-${now}`,
          name: data.name,
          boardId,
        } as Column;
      },
      updateCache: (old, optimisticColumn) => {
        if (!old) return old;
        return [...old, optimisticColumn].sort((a, b) => a.order - b.order);
      },
    });

  return useMutation<CreateColumnResponse, ApiError, CreateColumnRequest>({
    mutationFn: createColumn,
    onMutate: handleOptimisticUpdate,
    onError: rollback<GetColumnsResponse>(queryClient, [
      "columns",
      projectId,
      boardId,
    ]),
    onSuccess: handleSuccess<CreateColumnResponse, CreateColumnRequest>(
      queryClient,
      {
        invalidate: [["columns", projectId, boardId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
