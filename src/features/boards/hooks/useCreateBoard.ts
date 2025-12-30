import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Board,
  CreateBoardRequest,
  CreateBoardResponse,
  GetBoardsResponse,
} from "@features/boards/types";
import { createBoard } from "@features/boards/services";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@/shared/api/react-query";

export const useCreateBoard = (projectId: string | undefined) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: CreateBoardRequest) =>
    optimisticUpdateInfinite<GetBoardsResponse, Board, CreateBoardRequest>({
      queryKey: ["boards", variables.projectId],
      queryClient,
      variables,
      buildOptimisticItem: ({ data, projectId }) => {
        const now = new Date().toISOString();
        return {
          id: `temp-${now}`,
          name: data.name,
          projectId,
          createdAt: now,
          updatedAt: now,
        } as Board;
      },
      updateCache: (old, optimisticBoard) => {
        if (!old) return old;

        const first = old.pages[0];
        const newFirst = {
          ...first,
          data: [optimisticBoard, ...first.data],
        };

        return {
          ...old,
          pages: [newFirst, ...old.pages.slice(1)],
        };
      },
    });

  return useMutation<CreateBoardResponse, ApiError, CreateBoardRequest>({
    mutationFn: createBoard,
    onMutate: handleOptimisticUpdate,
    onError: rollbackInfinite<GetBoardsResponse>(queryClient, [
      "boards",
      projectId,
    ]),
    onSuccess: handleSuccess<CreateBoardResponse, CreateBoardRequest>(
      queryClient,
      {
        invalidate: [["boards", projectId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
