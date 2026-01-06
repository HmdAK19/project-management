import type { Task } from "./taskModel";

export type GetTasksResponse = {
  data: Task[];
  hasNextPage: boolean;
  limit: number;
  page: number;
  totalCount: number;
};