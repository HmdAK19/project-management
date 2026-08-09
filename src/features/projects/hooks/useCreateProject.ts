import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";
import type { ApiError } from "@shared/api/types";

import { projectKeys } from "../api";
import { createProject } from "../services";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  GetProjectsResponse,
  Project,
} from "../types";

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
        resultCallback: (project, variables) =>
          variables.options?.onSuccess?.(project),
      },
    ),
  });
};
