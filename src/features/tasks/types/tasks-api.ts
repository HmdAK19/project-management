export interface SprintTaskApiResponse {
  id: string;
  key: string;
  title: string;
  description?: string | null;
  priority: string;
  status: string;
  sprintId?: string | null;
  assignee?: { name: string } | null;
  assigneeId?: string | null;
  dueDate?: string | null;
  labels?: unknown;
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
import type { UserInfo } from "@features/users/types";

import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "./task";
