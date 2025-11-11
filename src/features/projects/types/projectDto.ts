import type { MutationOptions } from "@/shared/api/types";
import type { Project } from "@features/projects/types";

export type CreateProjectRequest = {
  data: Pick<Project, "name" | "description" | "ownerId">;
  options?: MutationOptions<void>;
};
export type CreateProjectResponse = Omit<
  Project,
  "owner" | "members" | "boards"
>;
export type UpdateProjectRequest = {
  data: Pick<Project, "id" | "name" | "description" | "status">;
  options?: MutationOptions<void>;
};

export type DeleteProjectResponse = Pick<Project, "id">;
export type DeleteProjectRequest = {
  id: string;
  options?: MutationOptions<void>;
};
