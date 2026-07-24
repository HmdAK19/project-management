import type { UserInfo } from "@features/users/types";

export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskStatus =
  | "backlog"
  | "todo"
  | "in_progress"
  | "review"
  | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  columnId: string;
  boardId: string;
  projectId: string;
  assigneeId?: UserInfo["id"];
  assigneeName?: UserInfo["name"];
  sprintId?: string;
  sprintName?: string;
  dueDate?: string;
  labels?: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface SprintTask {
  id: string;
  key: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  sprintId?: string;
  assigneeName?: string;
  assigneeId?: string;
  dueDate?: string;
  labels?: string[];
}
