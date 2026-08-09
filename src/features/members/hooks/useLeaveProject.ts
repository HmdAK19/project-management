import { useMutation, useQueryClient } from "@tanstack/react-query";

import { projectKeys } from "@features/projects";
import type { GetProjectsResponse } from "@features/projects/types";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { memberMessage } from "./memberMutationUtils";

import { leaveProject } from "../services";

export const useLeaveProject = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: leaveProject,
    onMutate: (projectId) =>
      optimisticUpdateInfinite<GetProjectsResponse, string, string>({
        queryClient,
        queryKey: projectKeys.list(),
        variables: projectId,
        buildOptimisticItem: (id) => id,
        updateCache: (old, id) =>
          old
            ? {
                ...old,
                pages: old.pages.map((page) => ({
                  ...page,
                  data: page.data.filter((project) => project.id !== id),
                  totalCount: Math.max(0, page.totalCount - 1),
                })),
              }
            : old,
      }),
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [projectKeys.list()],
      after: () =>
        showToast(memberMessage("notifications.leftProject"), "success"),
    }),
    onError: (error, variables, context) => {
      rollbackInfinite<GetProjectsResponse>(queryClient, projectKeys.list())(
        error,
        variables,
        context,
      );
      showToast(memberMessage("notifications.leaveFailed"), "error");
    },
  });
};
