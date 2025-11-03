import type { User } from "@features/users/types";
import type { ProjectStatus } from "@features/projects/types/project.status";

export interface Project {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  owner: User;
  members: string[];
  ownerId: number;
  createdAt: string;
  updatedAt: string;
}
