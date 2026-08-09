import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";
import type { ApiError } from "@shared/api/types";

import { projectKeys } from "../api";
import { updateProject } from "../services";
import type {
  UpdateProjectRequest,
  CreateProjectResponse,
  GetProjectsResponse,
  Project,
} from "../types";

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: UpdateProjectRequest) =>
    optimisticUpdateInfinite<
      GetProjectsResponse,
      Project,
      UpdateProjectRequest
    >({
      queryKey: projectKeys.list(),
      queryClient,
      variables,
      buildOptimisticItem: ({ data }) => {
        const now = new Date().toISOString();
        return {
          id: data.id,
          name: data.data.name,
          key: `key-${now}`,
          description: data.data.description,
          category: data.data.category,
          rgb: data.data.rgb,
        } as Project;
      },
      updateCache: (old, optimisticProject) => {
        if (!old) return old;

        const pages = old.pages.map((page) => {
          const data = page.data.map((p) => {
            if (p.id !== optimisticProject.id) return p;
            return { ...p, ...optimisticProject };
          });

          return { ...page, data };
        });

        return { ...old, pages };
      },
    });

  return useMutation<CreateProjectResponse, ApiError, UpdateProjectRequest>({
    mutationFn: updateProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackInfinite<GetProjectsResponse>(
      queryClient,
      projectKeys.list(),
    ),
    onSuccess: handleSuccess<CreateProjectResponse, UpdateProjectRequest>(
      queryClient,
      {
        invalidate: [projectKeys.list()],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      },
    ),
  });
};
