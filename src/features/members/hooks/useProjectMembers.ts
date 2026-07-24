import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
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

export const useProjectMembers = (projectId: string) =>
  useQuery({
    queryKey: memberKeys.list(projectId),
    queryFn: () => getProjectMembers(projectId),
    enabled: Boolean(projectId),
  });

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
      optimisticUpdate<
        ProjectMember[],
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
        updateCache: (members, member) =>
          members ? [...members, member] : members,
      }),
    onError: (error, variables, context) => {
      rollback<ProjectMember[]>(queryClient, queryKey)(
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
      optimisticUpdate<
        ProjectMember[],
        UpdateMemberRoleVariables,
        UpdateMemberRoleVariables
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (members, { memberId, role }) =>
          members?.map((member) =>
            member.id === memberId ? { ...member, role } : member,
          ),
      }),
    onError: (error, variables, context) => {
      rollback<ProjectMember[]>(queryClient, queryKey)(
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
      optimisticUpdate<ProjectMember[], string, string>({
        queryClient,
        queryKey,
        variables: memberId,
        buildOptimisticItem: (id) => id,
        updateCache: (members, removedMemberId) =>
          members?.filter((member) => member.id !== removedMemberId),
      }),
    onError: (error, variables, context) => {
      rollback<ProjectMember[]>(queryClient, queryKey)(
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
