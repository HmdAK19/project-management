import type { MutationOptions } from "@/shared/api/types";
import type { Project } from "@features/projects/types";
import type { PaginatedResponse } from "@shared/api/types";

export type GetProjectsResponse = PaginatedResponse<Project>;

export type CreateProjectRequest = {
  data: Pick<Project, "name" | "key" | "category" | "description" | "rgb" | "leadId">;
  options?: MutationOptions<void>;
};
export type CreateProjectResponse = Project;

export type UpdateProjectRequest = {
  data: Pick<Project, "id"> & CreateProjectRequest;
  options?: MutationOptions<void>;
};

export type DeleteProjectResponse = void;
export type DeleteProjectRequest = {
  id: string;
  options?: MutationOptions<void>;
};
