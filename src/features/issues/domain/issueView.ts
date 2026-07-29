import type { Sprint } from "@features/sprints";
import type { SprintTask } from "@features/tasks";
import type { IssueFilters, IssueItem } from "@features/issues/types";
import { normalizeTaskLabels } from "@features/tasks";

const priorityWeight = { urgent: 4, high: 3, medium: 2, low: 1 } as const;

const toIssue = (
  task: SprintTask,
  location: IssueItem["location"],
  sprintName?: string,
): IssueItem => ({
  id: task.id,
  key: task.key || `TASK-${task.id.slice(0, 6).toUpperCase()}`,
  title: task.title,
  status: task.status,
  priority: task.priority,
  assignee: task.assigneeName,
  assigneeId: task.assigneeId,
  dueDate: task.dueDate,
  labels: normalizeTaskLabels(task.labels),
  location,
  sprintName,
});

export const createIssueView = (
  backlog: SprintTask[],
  sprints: Sprint[],
): IssueItem[] => {
  const issues = new Map<string, IssueItem>();
  backlog.forEach((task) => issues.set(task.id, toIssue(task, "backlog")));
  sprints.forEach((sprint) =>
    sprint.tasks.forEach((task) =>
      issues.set(task.id, toIssue(task, "sprint", sprint.name)),
    ),
  );

  return Array.from(issues.values());
};

export const filterAndSortIssues = (
  issues: IssueItem[],
  filters: IssueFilters,
): IssueItem[] => {
  const query = filters.query.trim().toLocaleLowerCase();

  return issues
    .filter(
      (issue) =>
        !query ||
        [issue.key, issue.title, issue.assignee, ...issue.labels].some(
          (value) => value?.toLocaleLowerCase().includes(query),
        ),
    )
    .filter(
      (issue) => filters.status === "all" || issue.status === filters.status,
    )
    .filter(
      (issue) =>
        filters.priority === "all" || issue.priority === filters.priority,
    )
    .filter(
      (issue) =>
        filters.location === "all" || issue.location === filters.location,
    )
    .filter(
      (issue) =>
        filters.assigneeId === "all" ||
        (filters.assigneeId === "unassigned"
          ? !issue.assigneeId
          : issue.assigneeId === filters.assigneeId),
    )
    .sort((left, right) => {
      if (filters.sort === "priority")
        return priorityWeight[right.priority] - priorityWeight[left.priority];
      if (filters.sort === "title")
        return left.title.localeCompare(right.title);
      if (filters.sort === "dueDate")
        return (left.dueDate ?? "9999").localeCompare(right.dueDate ?? "9999");
      return (right.updatedAt ?? right.id).localeCompare(
        left.updatedAt ?? left.id,
      );
    });
};

export const issueMetrics = (issues: IssueItem[], now = new Date()) => ({
  total: issues.length,
  active: issues.filter(
    (issue) => issue.status === "in_progress" || issue.status === "review",
  ).length,
  overdue: issues.filter(
    (issue) =>
      issue.status !== "done" && issue.dueDate && new Date(issue.dueDate) < now,
  ).length,
  completed: issues.filter((issue) => issue.status === "done").length,
});
