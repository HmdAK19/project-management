import type { MutationOptions } from "@/shared/api/types";
import type { Task } from "./taskModel";

export type GetTasksResponse = {
  data: Task[];
  hasNextPage: boolean;
  limit: number;
  page: number;
  totalCount: number;
};

export type CreateTaskRequest = {
  projectId: string;
  boardId: string;
  columnId: string;
  data: Pick<Task, "title">;
  options?: MutationOptions<void>;
};

export type CreateTaskResponse = Task;

export type UpdateTaskRequest = CreateTaskRequest & { taskId: string };

export type DeleteTaskRequest = {
  projectId: string;
  boardId: string;
  columnId: string;
  taskId: string;
  options?: MutationOptions<void>;
};

export type DeleteTaskResponse = Pick<Task, "id">;
