import type { TaskPriority, TaskStatus } from "@features/tasks";

export type TimelineScale = "day" | "week" | "month";
export type TimelineFilter = "all" | "active" | "overdue" | "completed";

export interface TimelineItem {
  id: string;
  key: string;
  title: string;
  groupId: string;
  groupName: string;
  start: Date;
  end: Date;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: string;
  assigneeId?: string;
  progress: number;
}

export interface TimelineRange {
  start: Date;
  end: Date;
  days: Date[];
}

export interface TimelineGroup {
  id: string;
  name: string;
  tasks: TimelineItem[];
}
