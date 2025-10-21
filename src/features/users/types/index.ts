import type { Project } from "@/features/projects/types";

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  // tasks: Task[];
  projects: Project[];
  createdAt: string;
};