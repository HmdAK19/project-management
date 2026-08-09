import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";
import type { ApiError } from "@shared/api/types";

import { projectKeys } from "../api";
import { deleteProject } from "../services";
import type {
  DeleteProjectRequest,
  DeleteProjectResponse,
  GetProjectsResponse,
} from "../types";

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: DeleteProjectRequest) =>
    optimisticUpdateInfinite<GetProjectsResponse, string, DeleteProjectRequest>(
      {
        queryKey: projectKeys.list(),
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
    onError: rollbackInfinite<GetProjectsResponse>(
      queryClient,
      projectKeys.list(),
    ),
    onSuccess: handleSuccess<DeleteProjectResponse, DeleteProjectRequest>(
      queryClient,
      {
        invalidate: [projectKeys.list()],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      },
    ),
  });
};
