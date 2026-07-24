import type { QueryFunctionContext } from "@tanstack/react-query";

import axiosClient from "@shared/api/axios/axiosClient";
import { projectEndpoints } from "@features/projects/api";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  UpdateProjectRequest,
  DeleteProjectRequest,
  GetProjectsResponse,
} from "@features/projects/types";
import type { ApiResponse } from "@shared/api/types";
import { DEFAULT_PAGE_SIZE } from "@shared/api/constants";

export const getProjects = async ({
  pageParam,
}: QueryFunctionContext): Promise<GetProjectsResponse> => {
  const pParam = (pageParam as number) || 1;
  const response = await axiosClient.get<GetProjectsResponse>(
    projectEndpoints.root,
    { params: { page: pParam, limit: DEFAULT_PAGE_SIZE } },
  );
  return response.data;
};

export const createProject = async ({
  data: requestData,
}: CreateProjectRequest): Promise<CreateProjectResponse> => {
  const { data } = await axiosClient.post<ApiResponse<CreateProjectResponse>>(
    projectEndpoints.root,
    requestData,
  );
  return data.data;
};

export const updateProject = async ({
  data: { id, data: requestData },
}: UpdateProjectRequest): Promise<CreateProjectResponse> => {
  const { data } = await axiosClient.put<ApiResponse<CreateProjectResponse>>(
    projectEndpoints.byId(id),
    requestData,
  );
  return data.data;
};

export const deleteProject = ({ id }: DeleteProjectRequest): Promise<void> =>
  axiosClient.delete(projectEndpoints.byId(id));
