import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/shared/api/types";
import type {
  DeleteBoardRequest,
  GetBoardsResponse,
  DeleteBoardResponse,
} from "@features/boards/types";
import { deleteBoard } from "@features/boards/services";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@/shared/api/react-query";

export const useDeleteBoard = (projectId: string | undefined) => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: DeleteBoardRequest) =>
    optimisticUpdateInfinite<GetBoardsResponse, string, DeleteBoardRequest>({
      queryKey: ["boards", projectId],
      queryClient,
      variables,
      buildOptimisticItem: ({ boardId }) => boardId,
      updateCache: (old, boardId) => {
        if (!old) return old;

        const newPages = old.pages.map((page) => {
          const newData = page.data.filter((p) => p.id !== boardId);

          return { ...page, data: newData };
        });

        return { ...old, pages: newPages };
      },
    });

  return useMutation<DeleteBoardResponse, ApiError, DeleteBoardRequest>({
    mutationFn: deleteBoard,
    onMutate: handleOptimisticUpdate,
    onError: rollbackInfinite<GetBoardsResponse>(queryClient, [
      "boards",
      projectId,
    ]),
    onSuccess: handleSuccess<DeleteBoardResponse, DeleteBoardRequest>(
      queryClient,
      {
        invalidate: [["boards", projectId]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      }
    ),
  });
};
