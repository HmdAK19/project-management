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

export interface SprintTaskPayload {
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  projectId: string;
  reporterId: UserInfo["id"];
  sprintId?: string;
  assigneeId?: UserInfo["id"];
  dueDate?: string;
  labels?: string[];
}

export interface UpdateSprintTaskPayload extends SprintTaskPayload {
  id: string;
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
  sprintId?: string;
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
