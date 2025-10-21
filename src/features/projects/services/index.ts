import type { Project } from "@features/projects/types";
import axiosClient from "@shared/api/axios/axiosClient";
import { ENDPOINTS } from "@shared/api/endpoints";

export const projectService = {
  getAll: (): Promise<Project[]> => axiosClient.get(ENDPOINTS.PROJECTS.ROOT),
};
