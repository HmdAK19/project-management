import type { TaskPriority, TaskStatus } from "@features/tasks/types";

export type IssueLocation = "backlog" | "sprint";
export type IssueSort = "updated" | "dueDate" | "priority" | "title";

export interface IssueItem {
  id: string;
  key: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: string;
  assigneeId?: string;
  dueDate?: string;
  labels: string[];
  location: IssueLocation;
  sprintName?: string;
  updatedAt?: string;
}

export interface IssueFilters {
  query: string;
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  location: IssueLocation | "all";
  sort: IssueSort;
  assigneeId: string | "all" | "unassigned";
}
