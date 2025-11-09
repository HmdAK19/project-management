import type {
  Project,
  CreateProjectRequest,
  CreateProjectResponse,
} from "@features/projects/types";
import axiosClient from "@shared/api/axios/axiosClient";
import { ENDPOINTS } from "@shared/api/endpoints";

export const getProjects = async (): Promise<Project[]> =>
  axiosClient.get(ENDPOINTS.PROJECTS.ROOT);

export const createProject = (
  data: CreateProjectRequest
): Promise<CreateProjectResponse> =>
  axiosClient.post(ENDPOINTS.PROJECTS.ROOT, data);
