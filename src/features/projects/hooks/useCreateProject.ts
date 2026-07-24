import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createProject } from "@features/projects/services";
import { projectKeys } from "@features/projects/api/queryKeys";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  GetProjectsResponse,
  Project,
} from "@features/projects/types";
import type { ApiError } from "@shared/api/types";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (variables: CreateProjectRequest) =>
    optimisticUpdateInfinite<
      GetProjectsResponse,
      Project,
      CreateProjectRequest
    >({
      queryKey: projectKeys.list(),
      queryClient,
      variables,
      buildOptimisticItem: ({ data }) => {
        const now = new Date().toISOString();
        return {
          name: data.name,
          key: `key-${now}`,
          description: data.description ?? "",
        } as Project;
      },
      updateCache: (old, optimisticProject) => {
        if (!old) return old;

        const first = old.pages[0];
        const newFirst = {
          ...first,
          data: [optimisticProject, ...first.data],
        };

        return {
          ...old,
          pages: [newFirst, ...old.pages.slice(1)],
        };
      },
    });

  return useMutation<CreateProjectResponse, ApiError, CreateProjectRequest>({
    mutationFn: createProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackInfinite<GetProjectsResponse>(
      queryClient,
      projectKeys.list(),
    ),
    onSuccess: handleSuccess<CreateProjectResponse, CreateProjectRequest>(
      queryClient,
      {
        invalidate: [projectKeys.list()],
        variableCallback: (vars) => vars.options?.onSuccess?.(),
      },
    ),
  });
};
