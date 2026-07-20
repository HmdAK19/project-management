import type { Sprint } from "@features/sprints/types";
import type { SprintTask, TaskStatus } from "@features/tasks/types";

export interface AnalyticsSnapshot {
  total: number;
  completionRate: number;
  velocity: number;
  overdueRate: number;
  activeSprint?: Sprint;
  status: Array<{ key: TaskStatus; value: number }>;
  velocityTrend: Array<{ label: string; planned: number; completed: number }>;
  burnup: Array<{ label: string; scope: number; done: number }>;
  assignees: Array<{ name: string; total: number; completed: number; load: number }>;
}

const statuses: TaskStatus[] = ["backlog", "todo", "in_progress", "review", "done"];

export const buildProjectAnalytics = (sprints: Sprint[], now = new Date()): AnalyticsSnapshot => {
  const tasks = sprints.flatMap((sprint) => sprint.tasks);
  const completed = tasks.filter((task) => task.status === "done").length;
  const overdue = tasks.filter((task) => task.status !== "done" && task.dueDate && new Date(task.dueDate) < now).length;
  const completedSprints = sprints.filter((sprint) => sprint.status === "completed");
  const velocityTrend = sprints.slice(-6).map((sprint) => ({
    label: sprint.name,
    planned: sprint.tasks.length,
    completed: sprint.tasks.filter((task) => task.status === "done").length,
  }));
  const activeSprint = sprints.find((sprint) => sprint.status === "active");
  const activeTasks = activeSprint?.tasks ?? [];
  const burnup = activeTasks.map((_, index) => ({
    label: String(index + 1),
    scope: activeTasks.length,
    done: activeTasks.slice(0, index + 1).filter((task) => task.status === "done").length,
  }));
  const members = new Map<string, SprintTask[]>();
  tasks.forEach((task) => {
    const name = task.assigneeName ?? "Unassigned";
    members.set(name, [...(members.get(name) ?? []), task]);
  });
  const maxLoad = Math.max(...Array.from(members.values()).map((items) => items.length), 1);
  return {
    total: tasks.length,
    completionRate: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
    velocity: completedSprints.length
      ? Math.round(completedSprints.reduce((sum, sprint) => sum + sprint.tasks.filter((task) => task.status === "done").length, 0) / completedSprints.length)
      : completed,
    overdueRate: tasks.length ? Math.round((overdue / tasks.length) * 100) : 0,
    activeSprint,
    status: statuses.map((key) => ({ key, value: tasks.filter((task) => task.status === key).length })),
    velocityTrend,
    burnup,
    assignees: Array.from(members, ([name, items]) => ({
      name,
      total: items.length,
      completed: items.filter((task) => task.status === "done").length,
      load: Math.round((items.length / maxLoad) * 100),
    })).sort((a, b) => b.total - a.total).slice(0, 6),
  };
};
