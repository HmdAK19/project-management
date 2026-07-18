import type { Task } from "@features/tasks/types";
import type { TaskStatus } from "@features/tasks/types";

export interface Column {
  id: string;
  title: string;
  boardId: string;
  projectId: string;
  status: TaskStatus;
  color?: string;
  order: number;
  tasks: Task[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateColumnRequest {
  title: string;
  boardId: string;
  projectId: string;
  color?: string;
}

export interface UpdateColumnRequest extends Partial<CreateColumnRequest> {
  id: string;
}

export interface MoveColumnRequest {
  columnId: string;
  projectId: string;
  boardId: string;
  sourceIndex: number;
  destinationIndex: number;
}

export interface ColumnListResponse {
  columns: Column[];
  total: number;
}
