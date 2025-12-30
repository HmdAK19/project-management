import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  Board,
  UpdateBoardRequest,
  CreateBoardResponse,
  GetBoardsResponse,
} from "@features/boards/types";
import { updateBoard } from "@features/boards/services";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@/shared/api/react-query";

export const useUpdateBoard = (projectId: string | undefined) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: UpdateBoardRequest) =>
    optimisticUpdateInfinite<GetBoardsResponse, Board, UpdateBoardRequest>({
      queryKey: ["boards", projectId],
      queryClient,
      variables,
      buildOptimisticItem: ({ data, boardId }) => {
        const now = new Date().toISOString();
        return {
          id: boardId,
          name: data.name,
          projectId,
          createdAt: now,
          updatedAt: now,
        } as Board;
      },
      updateCache: (old, optimisticBoard) => {
        if (!old) return old;

        const pages = old.pages.map((page) => {
          const data = page.data.map((p) => {
            if (p.id !== optimisticBoard.id) return p;
            return { ...p, ...optimisticBoard };
          });

          return { ...page, data };
        });

        return { ...old, pages };
      },
    });

  return useMutation<CreateBoardResponse, ApiError, UpdateBoardRequest>({
    mutationFn: updateBoard,
    onMutate: handleOptimisticUpdate,
    onError: rollbackInfinite<GetBoardsResponse>(queryClient, [
      "boards",
      projectId,
    ]),
    onSuccess: handleSuccess<CreateBoardResponse, UpdateBoardRequest>(
      queryClient,
      {
        invalidate: [["boards", projectId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
