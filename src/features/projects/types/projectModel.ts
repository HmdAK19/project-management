import type { User } from "@features/users/types";
import type { ProjectStatus } from "@features/projects/types";

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  ownerId: string;
  owner?: User;
  members?: ProjectMember[];
  boards?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMember {
  id: string;
  user: Pick<User, "id" | "name" | "email">;
}
