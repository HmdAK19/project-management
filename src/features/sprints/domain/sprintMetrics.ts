import type { Sprint } from "@features/sprints/types";

export interface SprintMetrics {
  total: number;
  completed: number;
  remaining: number;
  progress: number;
}

export const getSprintMetrics = (sprint: Sprint): SprintMetrics => {
  const completed = sprint.tasks.filter((task) => task.status === "done").length;
  const total = sprint.tasks.length;
  return {
    total,
    completed,
    remaining: total - completed,
    progress: total ? Math.round((completed / total) * 100) : 0,
  };
};

export const sortSprints = (sprints: Sprint[]) =>
  [...sprints].sort((left, right) => {
    const leftDate = left.startDate ? Date.parse(left.startDate) : Infinity;
    const rightDate = right.startDate ? Date.parse(right.startDate) : Infinity;
    return leftDate - rightDate;
  });
