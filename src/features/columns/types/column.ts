import type { Task, TaskStatus } from "@features/tasks/types";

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
