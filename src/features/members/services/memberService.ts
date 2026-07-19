import axiosClient from "@shared/api/axios/axiosClient";
import type { UserInfo } from "@features/users/types";
import type { ProjectMember, ProjectRole } from "@features/members/types";
const endpoint = (projectId: string) => `/projects/${projectId}/members`;
export const memberService = {
  list: async (projectId: string) => (await axiosClient.get<ProjectMember[]>(endpoint(projectId))).data,
  users: async () => (await axiosClient.get<UserInfo[]>("/users")).data,
  add: async (projectId: string, userId: string, role: ProjectRole) => (await axiosClient.post<ProjectMember>(endpoint(projectId), { userId, role })).data,
  updateRole: async (projectId: string, memberId: string, role: ProjectRole) => (await axiosClient.patch<ProjectMember>(`${endpoint(projectId)}/${memberId}`, { role })).data,
  remove: async (projectId: string, memberId: string) => { await axiosClient.delete(`${endpoint(projectId)}/${memberId}`); },
};
