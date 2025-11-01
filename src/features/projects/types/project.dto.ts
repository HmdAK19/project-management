import type { Project } from "@features/projects/types/project.model";

export type ProjectCreateInput = Omit<Project, "id" | "createdAt" | "owner">;
export type ProjectUpdateInput = Partial<ProjectCreateInput>;
