import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks";

import { memberKeys } from "../api";
import { updateProjectMemberRole } from "../services";
import type { ProjectMember, UpdateMemberRoleVariables } from "../types";
import {
  getMemberErrorMessage,
  memberMessage,
  rollbackMemberMutation,
} from "./memberMutationUtils";

export const useUpdateMemberRole = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = memberKeys.list(projectId);

  return useMutation({
    mutationFn: ({ memberId, role }: UpdateMemberRoleVariables) =>
      updateProjectMemberRole(projectId, memberId, role),
    onMutate: (variables) =>
      optimisticUpdateInfinite<
        PaginatedResponse<ProjectMember>,
        UpdateMemberRoleVariables,
        UpdateMemberRoleVariables
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (cache, { memberId, role }) =>
          cache
            ? {
                ...cache,
                pages: cache.pages.map((page) => ({
                  ...page,
                  data: page.data.map((member) =>
                    member.id === memberId ? { ...member, role } : member,
                  ),
                })),
              }
            : cache,
      }),
    onError: (error, variables, context) => {
      rollbackMemberMutation(queryClient, queryKey)(error, variables, context);
      showToast(
        getMemberErrorMessage(
          error,
          memberMessage("notifications.roleUpdateFailed"),
        ),
        "error",
      );
    },
    onSuccess: handleSuccess<ProjectMember, UpdateMemberRoleVariables>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () =>
          showToast(memberMessage("notifications.roleUpdated"), "success"),
      },
    ),
  });
};
