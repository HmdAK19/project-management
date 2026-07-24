import type { SprintTask } from "@features/tasks/types";

export type SprintStatus = "active" | "future" | "completed";
export type SprintTaskSummary = SprintTask;

export interface Sprint {
  id: string;
  projectId?: string;
  name: string;
  status: SprintStatus;
  startDate?: string;
  endDate?: string;
  goal?: string;
  tasks: SprintTaskSummary[];
  createdAt: string;
  updatedAt: string;
}
