import type { QueryFunctionContext } from "@tanstack/react-query";

import axiosClient from "@shared/api/axios/axiosClient";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  UpdateProjectRequest,
  DeleteProjectRequest,
  GetProjectsResponse,
} from "@features/projects/types";
import { ENDPOINTS } from "@shared/api/endpoints";
import type { ApiResponse } from "@shared/api/types";

export const PAGE_SIZE = 10;

export const getProjects = async ({
  pageParam,
}: QueryFunctionContext): Promise<GetProjectsResponse> => {
  const pParam = (pageParam as number) || 1;
  const response: GetProjectsResponse = await axiosClient.get(
    `${ENDPOINTS.PROJECTS.ROOT}?page=${pParam}&limit=${PAGE_SIZE}`,
  );
  return response;
};

export const createProject = async ({
  data: requestData,
}: CreateProjectRequest): Promise<CreateProjectResponse> => {
  const { data } = await axiosClient.post<ApiResponse<CreateProjectResponse>>(
    ENDPOINTS.PROJECTS.ROOT,
    requestData,
  );
  return data.data;
};

export const updateProject = async ({
  data: { id, data: requestData },
}: UpdateProjectRequest): Promise<CreateProjectResponse> => {
  const { data } = await axiosClient.put<ApiResponse<CreateProjectResponse>>(
    ENDPOINTS.PROJECTS.BY_ID(id),
    requestData,
  );
  return data.data;
};

export const deleteProject = ({ id }: DeleteProjectRequest): Promise<void> =>
  axiosClient.delete(ENDPOINTS.PROJECTS.BY_ID(id));
