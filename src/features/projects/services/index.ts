import type {
  CreateProjectRequest,
  CreateProjectResponse,
  UpdateProjectRequest,
  DeleteProjectResponse,
  DeleteProjectRequest,
  GetProjectsResponse,
} from "@features/projects/types";
import axiosClient from "@shared/api/axios/axiosClient";
import { ENDPOINTS } from "@shared/api/endpoints";
import type { QueryFunctionContext } from "@tanstack/react-query";

export const PAGE_SIZE = 10;

export const getProjects = async ({
  pageParam,
}: QueryFunctionContext): Promise<GetProjectsResponse> => {
  const pParam = (pageParam as number) || 1;
  const response: GetProjectsResponse = await axiosClient.get(
    `${ENDPOINTS.PROJECTS.ROOT}?page=${pParam}&limit=${PAGE_SIZE}`
  );
  return response;
};

export const createProject = ({
  data,
}: CreateProjectRequest): Promise<CreateProjectResponse> =>
  axiosClient.post(ENDPOINTS.PROJECTS.ROOT, data);

export const updateProject = ({
  data,
}: UpdateProjectRequest): Promise<CreateProjectResponse> => {
  const { id, ...requestData } = data;
  return axiosClient.put(ENDPOINTS.PROJECTS.BY_ID(id), requestData);
};

export const deleteProject = ({
  id,
}: DeleteProjectRequest): Promise<DeleteProjectResponse> =>
  axiosClient.delete(ENDPOINTS.PROJECTS.BY_ID(id));
