import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";

import { useToast } from "@shared/hooks/useToast";
import {
  handleSuccess,
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { memberKeys } from "@features/members/api";
import { userKeys } from "@features/users/api";
import {
  addProjectMember,
  getAvailableUsers,
  getProjectMembers,
  removeProjectMember,
  updateProjectMemberRole,
} from "@features/members/services";
import type { ProjectMember, ProjectRole } from "@features/members/types";
import type { UserInfo } from "@features/users/types";

type AddMemberVariables = {
  userId: string;
  role: ProjectRole;
};

type UpdateMemberRoleVariables = {
  memberId: string;
  role: ProjectRole;
};

const message = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const useProjectMembers = (
  projectId: string,
  options: { loadAll?: boolean } = {},
) => {
  const query = useInfiniteQuery({
    queryKey: memberKeys.list(projectId),
    queryFn: ({ pageParam }) => getProjectMembers(projectId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (page) =>
      page.hasNextPage ? page.page + 1 : undefined,
    enabled: Boolean(projectId),
  });
  const { fetchNextPage, hasNextPage, isFetchingNextPage } = query;

  useEffect(() => {
    if (
      options.loadAll &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      void fetchNextPage();
    }
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    options.loadAll,
  ]);

  return query;
};

export const useAvailableUsers = () =>
  useQuery({ queryKey: userKeys.list(), queryFn: getAvailableUsers });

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
            queryClient.getQueryData<UserInfo[]>(userKeys.list()) ?? [];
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
      rollbackInfinite<PaginatedResponse<ProjectMember>>(
        queryClient,
        queryKey,
      )(
        error,
        variables,
        context,
      );
      showToast(message(error, "Could not add member"), "error");
    },
    onSuccess: handleSuccess<ProjectMember, AddMemberVariables>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () => showToast("Member added to project", "success"),
      },
    ),
  });
};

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
      rollbackInfinite<PaginatedResponse<ProjectMember>>(
        queryClient,
        queryKey,
      )(
        error,
        variables,
        context,
      );
      showToast(message(error, "Could not update role"), "error");
    },
    onSuccess: handleSuccess<ProjectMember, UpdateMemberRoleVariables>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () => showToast("Member role updated", "success"),
      },
    ),
  });
};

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
      rollbackInfinite<PaginatedResponse<ProjectMember>>(
        queryClient,
        queryKey,
      )(
        error,
        variables,
        context,
      );
      showToast(message(error, "Could not remove member"), "error");
    },
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Member removed from project", "success"),
    }),
  });
};
