import type { Project } from "@features/projects/types";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  // tasks: Task[];
  projects: Project[];
  createdAt: string;
}

export type UserInfo = Pick<User, "id" | "name" | "email"> & { token?: string };
