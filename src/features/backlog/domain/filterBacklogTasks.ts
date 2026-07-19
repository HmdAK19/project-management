import type { SprintTask, TaskPriority, TaskStatus } from "@features/tasks/types";

export interface BacklogFilters { search: string; priority: "all" | TaskPriority; status: "all" | TaskStatus; }
export const filterBacklogTasks = (tasks: SprintTask[], filters: BacklogFilters) => tasks.filter((task) => {
  const matchesSearch = `${task.key} ${task.title} ${task.description ?? ""}`.toLowerCase().includes(filters.search.trim().toLowerCase());
  return matchesSearch && (filters.priority === "all" || task.priority === filters.priority) && (filters.status === "all" || task.status === filters.status);
});
