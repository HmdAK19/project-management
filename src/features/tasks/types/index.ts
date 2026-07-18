import type { UserInfo } from "@features/users/types";

export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "backlog" | "todo" | "in_progress" | "review" | "done";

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
  dueDate?: string;
  labels?: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  priority?: TaskPriority;
  columnId: string;
  boardId: string;
  projectId: string;
  status: TaskStatus;
  reporterId: UserInfo["id"];
  assigneeId?: UserInfo["id"];
  dueDate?: string;
  labels?: string[];
}

export interface UpdateTaskRequest extends Partial<CreateTaskRequest> {
  id: string;
}

export interface MoveTaskRequest {
  projectId: string;
  boardId: string;
  taskId: string;
  sourceColumnId: string;
  destinationColumnId: string;
  sourceIndex: number;
  destinationIndex: number;
}

export interface TaskListResponse {
  tasks: Task[];
  total: number;
}
