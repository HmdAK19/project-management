import type { SprintTask, TaskStatus } from "@features/tasks/types";

export interface DashboardMetrics {
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
  progress: number;
  byStatus: Array<{ status: TaskStatus; count: number }>;
  byPriority: Array<{ priority: SprintTask["priority"]; count: number }>;
}

export type RecentWorkItem = SprintTask & { sprintName: string };
