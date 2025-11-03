import type { Project } from "@features/projects/types/project.model";
import type { CreateProjectRequest } from "@features/projects/types/project.dto";
import axiosClient from "@shared/api/axios/axiosClient";
import { ENDPOINTS } from "@shared/api/endpoints";

export const getProjects = async (): Promise<Project[]> =>
  axiosClient.get(ENDPOINTS.PROJECTS.ROOT);

export const createProject = (data: CreateProjectRequest) =>
  axiosClient.post(ENDPOINTS.PROJECTS.ROOT, data);
