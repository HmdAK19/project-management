import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { UserInfo } from "@features/users";
import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks";

import { memberKeys } from "../api";
import { addProjectMember } from "../services";
import type { AddMemberVariables, ProjectMember } from "../types";
import {
  getMemberErrorMessage,
  memberMessage,
  rollbackMemberMutation,
} from "./memberMutationUtils";

export const useAddProjectMember = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = memberKeys.list(projectId);

  return useMutation({
    mutationFn: ({ userId, role }: AddMemberVariables) =>
      addProjectMember(projectId, userId, role),
    onMutate: (variables) =>
      optimisticUpdateInfinite<
        PaginatedResponse<ProjectMember>,
        ProjectMember,
        AddMemberVariables
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: ({ userId, role }) => {
          const users =
            queryClient.getQueryData<UserInfo[]>(
              memberKeys.available(projectId),
            ) ?? [];
          const user = users.find((item) => item.id === userId) ?? {
            id: userId,
            name: "New member",
            email: "",
          };

          return {
            id: `optimistic-${crypto.randomUUID()}`,
            projectId,
            userId,
            role,
            user,
            workload: 0,
            completed: 0,
            createdAt: new Date().toISOString(),
          };
        },
        updateCache: (cache, member) => {
          if (!cache) return cache;
          const [firstPage, ...remainingPages] = cache.pages;
          if (!firstPage) return cache;
          return {
            ...cache,
            pages: [
              {
                ...firstPage,
                data: [...firstPage.data, member],
                totalCount: firstPage.totalCount + 1,
              },
              ...remainingPages,
            ],
          };
        },
      }),
    onError: (error, variables, context) => {
      rollbackMemberMutation(queryClient, queryKey)(error, variables, context);
      showToast(getMemberErrorMessage(error, memberMessage("notifications.addFailed")), "error");
    },
    onSuccess: handleSuccess<ProjectMember, AddMemberVariables>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast(memberMessage("notifications.added"), "success"),
    }),
  });
};
