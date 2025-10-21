import type { User } from "@features/users/types";

export type ProjectStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED"

export type Project = {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  owner: User;
  ownerId: number;
  createdAt: string;
};

export type ProjectCreateInput = Omit<Project, "id" | "createdAt" | "owner">;
export type ProjectUpdateInput = Partial<ProjectCreateInput>;
