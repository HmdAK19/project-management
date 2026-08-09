import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks/useToast";

import { memberKeys } from "../api";
import { removeProjectMember } from "../services";
import type { ProjectMember } from "../types";
import {
  getMemberErrorMessage,
  rollbackMemberMutation,
} from "./memberMutationUtils";

export const useRemoveProjectMember = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = memberKeys.list(projectId);

  return useMutation({
    mutationFn: (memberId: string) => removeProjectMember(projectId, memberId),
    onMutate: (memberId) =>
      optimisticUpdateInfinite<
        PaginatedResponse<ProjectMember>,
        string,
        string
      >({
        queryClient,
        queryKey,
        variables: memberId,
        buildOptimisticItem: (id) => id,
        updateCache: (cache, removedMemberId) =>
          cache
            ? {
                ...cache,
                pages: cache.pages.map((page) => ({
                  ...page,
                  data: page.data.filter(
                    (member) => member.id !== removedMemberId,
                  ),
                  totalCount: Math.max(0, page.totalCount - 1),
                })),
              }
            : cache,
      }),
    onError: (error, variables, context) => {
      rollbackMemberMutation(queryClient, queryKey)(error, variables, context);
      showToast(
        getMemberErrorMessage(error, "Could not remove member"),
        "error",
      );
    },
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Member removed from project", "success"),
    }),
  });
};
