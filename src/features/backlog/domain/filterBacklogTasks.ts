import type { SprintTask } from "@features/tasks";
import type { BacklogFilters } from "@features/backlog";

export const filterBacklogTasks = (
  tasks: SprintTask[],
  filters: BacklogFilters,
) =>
  tasks.filter((task) => {
    const matchesSearch = `${task.key} ${task.title} ${task.description ?? ""}`
      .toLowerCase()
      .includes(filters.search.trim().toLowerCase());
    return (
      matchesSearch &&
      (filters.priority === "all" || task.priority === filters.priority) &&
      (filters.status === "all" || task.status === filters.status)
    );
  });
