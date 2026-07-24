import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";
import { memberKeys } from "@features/members/api/queryKeys";
import { userKeys } from "@features/users/api/queryKeys";
import {
  addProjectMember,
  getAvailableUsers,
  getProjectMembers,
  removeProjectMember,
  updateProjectMemberRole,
} from "@features/members/services";
import type { ProjectRole } from "@features/members/types";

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
  const client = useQueryClient();
  const { showToast } = useToast();
  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: ProjectRole }) =>
      addProjectMember(projectId, userId, role),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: memberKeys.list(projectId) });
      showToast("Member added to project", "success");
    },
    onError: (error) =>
      showToast(message(error, "Could not add member"), "error"),
  });
};

export const useUpdateMemberRole = (projectId: string) => {
  const client = useQueryClient();
  const { showToast } = useToast();
  return useMutation({
    mutationFn: ({ memberId, role }: { memberId: string; role: ProjectRole }) =>
      updateProjectMemberRole(projectId, memberId, role),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: memberKeys.list(projectId) });
      showToast("Member role updated", "success");
    },
    onError: (error) =>
      showToast(message(error, "Could not update role"), "error"),
  });
};

export const useRemoveProjectMember = (projectId: string) => {
  const client = useQueryClient();
  const { showToast } = useToast();
  return useMutation({
    mutationFn: (memberId: string) => removeProjectMember(projectId, memberId),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: memberKeys.list(projectId) });
      showToast("Member removed from project", "success");
    },
    onError: (error) =>
      showToast(message(error, "Could not remove member"), "error"),
  });
};
