import type { Project } from "@features/projects/types";

export type CreateProjectRequest = Pick<
  Project,
  "name" | "description" | "ownerId"
>;
export type CreateProjectResponse = Omit<Project, "owner" | "members" | "boards">;
export type UpdateProjectRequest = Pick<
  Project,
  "name" | "description" | "status" | "updatedAt"
>;
