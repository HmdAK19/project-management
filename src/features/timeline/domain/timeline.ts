import type { Sprint } from "@features/sprints";
import type { SprintTask, TaskStatus } from "@features/tasks";
import type {
  TimelineFilter,
  TimelineItem,
  TimelineRange,
} from "@features/timeline/types";

const DAY = 86_400_000;
const progressByStatus: Record<TaskStatus, number> = {
  backlog: 0,
  todo: 10,
  in_progress: 55,
  review: 82,
  done: 100,
};

export const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const differenceInDays = (left: Date, right: Date) =>
  Math.round((startOfDay(left).getTime() - startOfDay(right).getTime()) / DAY);

const safeDate = (value: string | undefined, fallback: Date) => {
  const parsed = value ? new Date(value) : fallback;
  return Number.isNaN(parsed.getTime()) ? fallback : startOfDay(parsed);
};

const taskStart = (task: SprintTask, sprintStart: Date, index: number) => {
  const due = safeDate(
    task.dueDate,
    addDays(sprintStart, Math.min(index + 3, 12)),
  );
  return addDays(due, -(task.status === "done" ? 4 : 2));
};

export const buildTimelineItems = (sprints: Sprint[]): TimelineItem[] =>
  sprints.flatMap((sprint) => {
    const fallbackStart = addDays(
      startOfDay(new Date()),
      sprint.status === "future" ? 4 : -7,
    );
    const sprintStart = safeDate(sprint.startDate, fallbackStart);
    return sprint.tasks.map((task, index) => {
      const start = taskStart(task, sprintStart, index);
      const due = safeDate(task.dueDate, addDays(start, 3));
      return {
        id: task.id,
        key: task.key || `TASK-${index + 1}`,
        title: task.title,
        groupId: sprint.id,
        groupName: sprint.name,
        start,
        end: due < start ? start : due,
        status: task.status,
        priority: task.priority,
        assignee: task.assigneeName,
        assigneeId: task.assigneeId,
        progress: progressByStatus[task.status],
      };
    });
  });

export const getTimelineRange = (
  items: TimelineItem[],
  anchor = new Date(),
): TimelineRange => {
  const today = startOfDay(anchor);
  const dates = items.flatMap((item) => [item.start, item.end]);
  const earliest = dates.length
    ? new Date(Math.min(...dates.map(Number)))
    : today;
  const latest = dates.length
    ? new Date(Math.max(...dates.map(Number)))
    : today;
  const start = addDays(
    earliest < addDays(today, -7) ? earliest : addDays(today, -7),
    -2,
  );
  const end = addDays(
    latest > addDays(today, 14) ? latest : addDays(today, 14),
    3,
  );
  const days = Array.from(
    { length: differenceInDays(end, start) + 1 },
    (_, index) => addDays(start, index),
  );
  return { start, end, days };
};

export const filterTimelineItems = (
  items: TimelineItem[],
  filter: TimelineFilter,
  query: string,
  today = startOfDay(new Date()),
) =>
  items.filter((item) => {
    const matchesQuery =
      !query ||
      `${item.title} ${item.key} ${item.assignee ?? ""}`
        .toLowerCase()
        .includes(query.toLowerCase());
    if (!matchesQuery || filter === "all") return matchesQuery;
    if (filter === "completed") return item.status === "done";
    if (filter === "overdue") return item.end < today && item.status !== "done";
    return item.status === "in_progress" || item.status === "review";
  });

export const groupTimelineItems = (items: TimelineItem[]) =>
  Array.from(
    items.reduce(
      (groups, item) =>
        groups.set(item.groupId, [...(groups.get(item.groupId) ?? []), item]),
      new Map<string, TimelineItem[]>(),
    ),
    ([id, tasks]) => ({ id, name: tasks[0]?.groupName ?? "Sprint", tasks }),
  );
