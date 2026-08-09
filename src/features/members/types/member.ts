import type { UserInfo } from "@features/users";

import type { ProjectRole } from "./authorization";

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  role: ProjectRole;
  user: UserInfo;
  workload: number;
  completed: number;
  createdAt: string;
}
