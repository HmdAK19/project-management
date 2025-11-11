import type { MutationOptions } from "@/shared/api/types";
import type { Project } from "@features/projects/types";

export type CreateProjectRequest = Pick<
  Project,
  "name" | "description" | "ownerId"
>;
export type CreateProjectResponse = Omit<
  Project,
  "owner" | "members" | "boards"
>;
export type UpdateProjectRequest = Pick<
  Project,
  "id" | "name" | "description" | "status"
>;

export type DeleteProjectResponse = Pick<Project, "id">;
export type DeleteProjectRequest = {
  id: string;
  options?: MutationOptions<void>;
};
