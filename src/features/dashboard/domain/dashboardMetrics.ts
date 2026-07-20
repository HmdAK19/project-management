import type { Sprint } from "@features/sprints/types";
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

const STATUS_ORDER: TaskStatus[] = ["backlog", "todo", "in_progress", "review", "done"];
const PRIORITY_ORDER: SprintTask["priority"][] = ["urgent", "high", "medium", "low"];

export const buildDashboardMetrics = (sprints: Sprint[], now = new Date()): DashboardMetrics => {
  const tasks = sprints.flatMap((sprint) => sprint.tasks);
  const completed = tasks.filter((task) => task.status === "done").length;
  const overdue = tasks.filter((task) => task.status !== "done" && task.dueDate && new Date(task.dueDate) < now).length;
  return {
    total: tasks.length,
    completed,
    inProgress: tasks.filter((task) => task.status === "in_progress" || task.status === "review").length,
    overdue,
    progress: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
    byStatus: STATUS_ORDER.map((status) => ({ status, count: tasks.filter((task) => task.status === status).length })),
    byPriority: PRIORITY_ORDER.map((priority) => ({ priority, count: tasks.filter((task) => task.priority === priority).length })),
  };
};

export const getRecentTasks = (sprints: Sprint[], limit = 5) =>
  sprints.flatMap((sprint) => sprint.tasks.map((task) => ({ ...task, sprintName: sprint.name }))).slice(0, limit);
