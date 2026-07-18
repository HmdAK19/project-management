export type SprintStatus = "active" | "future" | "completed";

import type { SprintTask } from "@features/tasks/types";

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

export interface SprintPayload {
  projectId: string;
  name: string;
  startDate?: string;
  endDate?: string;
  goal?: string;
}

export interface UpdateSprintPayload extends SprintPayload {
  id: string;
  status: SprintStatus;
}

export interface CompleteSprintPayload {
  sprintId: string;
  moveToSprintId?: string;
}
