import type { MutationOptions } from "@/shared/api/types";
import type { Project } from "@features/projects/types";

export type GetProjectsResponse = {
  data: Project[];
  hasNextPage: boolean;
  limit: number;
  page: number;
  totalCount: number;
};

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
