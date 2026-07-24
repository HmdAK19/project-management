import type { UserInfo } from "@features/users/types";

export type ProjectRole = "ADMIN" | "MEMBER";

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
