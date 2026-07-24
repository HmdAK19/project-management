import axiosClient from "@shared/api/axios/axiosClient";
import { memberEndpoints } from "@features/members/api/endpoints";
import type { UserInfo } from "@features/users/types";
import { userEndpoints } from "@features/users/api/endpoints";
import type { ProjectMember, ProjectRole } from "@features/members/types";

export const getProjectMembers = async (projectId: string) =>
  (
    await axiosClient.get<ProjectMember[]>(memberEndpoints.root(projectId))
  ).data;

export const getAvailableUsers = async () =>
  (await axiosClient.get<UserInfo[]>(userEndpoints.root)).data;

export const addProjectMember = async (
  projectId: string,
  userId: string,
  role: ProjectRole,
) =>
  (
    await axiosClient.post<ProjectMember>(memberEndpoints.root(projectId), {
      userId,
      role,
    })
  ).data;

export const updateProjectMemberRole = async (
  projectId: string,
  memberId: string,
  role: ProjectRole,
) =>
  (
    await axiosClient.patch<ProjectMember>(
      memberEndpoints.byId(projectId, memberId),
      { role },
    )
  ).data;

export const removeProjectMember = async (
  projectId: string,
  memberId: string,
): Promise<void> => {
  await axiosClient.delete(memberEndpoints.byId(projectId, memberId));
};
