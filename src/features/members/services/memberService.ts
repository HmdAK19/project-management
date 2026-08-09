import type { UserInfo } from "@features/users";
import axiosClient from "@shared/api/axios/axiosClient";
import { DEFAULT_PAGE_SIZE } from "@shared/api/constants";
import type { PaginatedResponse } from "@shared/api/types";

import { memberEndpoints } from "../api";
import type { ProjectMember, ProjectRole } from "../types";

export const getProjectMembers = async (
  projectId: string,
  page: number,
): Promise<PaginatedResponse<ProjectMember>> =>
  (
    await axiosClient.get<PaginatedResponse<ProjectMember>>(
      memberEndpoints.root(projectId),
      { params: { page, limit: DEFAULT_PAGE_SIZE } },
    )
  ).data;

export const getAvailableUsers = async (projectId: string) =>
  (await axiosClient.get<UserInfo[]>(memberEndpoints.available(projectId)))
    .data;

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

export const leaveProject = async (projectId: string): Promise<void> => {
  await axiosClient.delete(memberEndpoints.me(projectId));
};

export const transferProjectOwnership = async (
  projectId: string,
  memberId: string,
) =>
  (
    await axiosClient.post<ProjectMember>(
      memberEndpoints.transferOwnership(projectId, memberId),
    )
  ).data;
