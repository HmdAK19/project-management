export interface SprintApiTask {
  id: string;
  key: string;
  title: string;
  description?: string | null;
  status: string;
  priority: string;
  sprintId?: string | null;
  dueDate?: string | null;
  labels?: unknown;
  assignee?: { name: string } | null;
  assigneeId?: string | null;
}

export interface SprintApiResponse {
  id: string;
  projectId?: string | null;
  name: string;
  status: "ACTIVE" | "FUTURE" | "COMPLETED";
  startDate?: string | null;
  endDate?: string | null;
  goal?: string | null;
  tasks?: SprintApiTask[];
  createdAt: string;
  updatedAt: string;
}
