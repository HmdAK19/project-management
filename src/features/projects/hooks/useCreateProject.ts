import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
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

        // Keep the onboarding layout stable while the very first project is
        // being created. Switching to the populated layout here would remount
        // the open dialog and cause a visible jump.
        if (old.pages.every((page) => page.data.length === 0)) return old;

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
    onSuccess: async (project, variables) => {
      // Close the create dialog (and navigate during onboarding) before the
      // list refresh changes the empty-state layout underneath it.
      variables.options?.onSuccess?.(project);
      await queryClient.invalidateQueries({ queryKey: projectKeys.list() });
    },
  });
};
