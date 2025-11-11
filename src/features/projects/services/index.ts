import type {
  Project,
  CreateProjectRequest,
  CreateProjectResponse,
  UpdateProjectRequest,
  DeleteProjectResponse,
  DeleteProjectRequest,
} from "@features/projects/types";
import axiosClient from "@shared/api/axios/axiosClient";
import { ENDPOINTS } from "@shared/api/endpoints";

export const getProjects = async (): Promise<Project[]> =>
  axiosClient.get(ENDPOINTS.PROJECTS.ROOT);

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
