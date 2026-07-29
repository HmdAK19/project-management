import type { TaskPriority, TaskStatus } from "@features/tasks";

export interface BacklogFilters {
  search: string;
  priority: "all" | TaskPriority;
  status: "all" | TaskStatus;
}
