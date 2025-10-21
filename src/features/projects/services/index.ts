import type { Project, ProjectCreateInput } from "@features/projects/types";
import axiosClient from "@shared/api/axios/axiosClient";
import { ENDPOINTS } from "@shared/api/endpoints";

export const projectService = {
  getAll: (): Promise<Project[]> => axiosClient.get(ENDPOINTS.PROJECTS.ROOT),
  create: (data: ProjectCreateInput) => axiosClient.post(ENDPOINTS.PROJECTS.ROOT, data),
  //   update: (id, data) => axiosClient.put(ENDPOINTS.PROJECTS.BY_ID(id), data),
  //   delete: (id) => axiosClient.delete(ENDPOINTS.PROJECTS.BY_ID(id)),
};
