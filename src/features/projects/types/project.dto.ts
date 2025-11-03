import type { Project } from "@features/projects/types/project.model";

export type CreateProjectRequest = Omit<Project, "id" | "createdAt" | "owner">;
export type UpdateProjectRequest = Partial<CreateProjectRequest>;
