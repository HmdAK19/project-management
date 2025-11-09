import type { User } from "@features/users/types";
import type { ProjectStatus } from "@features/projects/types";

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  ownerId: string;
  owner: User;
  members?: string[];
  boards?: string[];
  createdAt: string;
  updatedAt: string;
}
