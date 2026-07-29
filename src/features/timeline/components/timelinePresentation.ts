import type { TaskPriority } from "@features/tasks";
import type { TimelineScale } from "@features/timeline/types";
export const TIMELINE_SIDEBAR_WIDTH = 310;
export const timelineCellWidth: Record<TimelineScale, number> = {
  day: 52,
  week: 24,
  month: 12,
};
export const timelinePriorityColors: Record<TaskPriority, string> = {
  low: "#64748b",
  medium: "#3b82f6",
  high: "#f59e0b",
  urgent: "#ef4444",
};
