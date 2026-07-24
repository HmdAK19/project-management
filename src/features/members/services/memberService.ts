import axiosClient from "@shared/api/axios/axiosClient";
import type { UserInfo } from "@features/users/types";
import type { ProjectMember, ProjectRole } from "@features/members/types";

const endpoint = (projectId: string) => `/projects/${projectId}/members`;

export const getProjectMembers = async (projectId: string) =>
  (await axiosClient.get<ProjectMember[]>(endpoint(projectId))).data;

export const getAvailableUsers = async () =>
  (await axiosClient.get<UserInfo[]>("/users")).data;

export const addProjectMember = async (
  projectId: string,
  userId: string,
  role: ProjectRole,
) =>
  (
    await axiosClient.post<ProjectMember>(endpoint(projectId), {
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
      `${endpoint(projectId)}/${memberId}`,
      { role },
    )
  ).data;

export const removeProjectMember = async (
  projectId: string,
  memberId: string,
): Promise<void> => {
  await axiosClient.delete(`${endpoint(projectId)}/${memberId}`);
};
