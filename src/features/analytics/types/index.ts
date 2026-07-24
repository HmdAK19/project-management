import type { Sprint } from "@features/sprints/types";
import type { TaskStatus } from "@features/tasks/types";

export interface AnalyticsSnapshot {
  total: number;
  completionRate: number;
  velocity: number;
  overdueRate: number;
  activeSprint?: Sprint;
  status: Array<{ key: TaskStatus; value: number }>;
  velocityTrend: Array<{ label: string; planned: number; completed: number }>;
  burnup: Array<{ label: string; scope: number; done: number }>;
  assignees: Array<{
    name: string;
    total: number;
    completed: number;
    load: number;
  }>;
}

export interface AnalyticsComparisonPoint {
  label: string;
  primary: number;
  secondary?: number;
}
