import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteProject } from "@features/projects/services";
import type {
  DeleteProjectRequest,
  DeleteProjectResponse,
  GetProjectsResponse,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@/shared/api/react-query";

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: DeleteProjectRequest) =>
    optimisticUpdateInfinite<GetProjectsResponse, string, DeleteProjectRequest>(
      {
        queryKey: ["projects"],
        queryClient,
        variables,
        buildOptimisticItem: ({ id }) => id,
        updateCache: (old, projectId) => {
          if (!old) return old;

          const newPages = old.pages.map((page) => {
            const newData = page.data.filter((p) => p.id !== projectId);

            return { ...page, data: newData };
          });

          return { ...old, pages: newPages };
        },
      },
    );

  return useMutation<DeleteProjectResponse, ApiError, DeleteProjectRequest>({
    mutationFn: deleteProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackInfinite<GetProjectsResponse>(queryClient, ["projects"]),
    onSuccess: handleSuccess<DeleteProjectResponse, DeleteProjectRequest>(
      queryClient,
      {
        invalidate: [["projects"]],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      },
    ),
  });
};
