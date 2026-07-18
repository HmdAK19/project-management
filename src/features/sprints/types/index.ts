export type SprintStatus = "active" | "future" | "completed";

export interface SprintTaskSummary {
  id: string;
  key: string;
  title: string;
  status: string;
  priority: string;
  assigneeName?: string;
}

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
