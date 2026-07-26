import type {
  ActivityCategory,
  ActivityFilters,
  ActivityGroup,
  ActivityLog,
} from "@features/activity/types";
import { formatPersianDate } from "@shared/utils/date";

export const categoryOf = (log: ActivityLog): ActivityCategory => {
  const value = `${log.action} ${log.details}`.toLowerCase();
  if (value.includes("sprint")) return "sprint";
  if (
    value.includes("member") ||
    value.includes("team") ||
    value.includes("role")
  )
    return "team";
  if (value.includes("project")) return "project";
  if (
    log.taskId ||
    log.taskKey ||
    value.includes("task") ||
    value.includes("issue")
  )
    return "task";
  return "other";
};

export const filterActivity = (
  logs: ActivityLog[],
  filters: ActivityFilters,
) => {
  const query = filters.query.trim().toLowerCase();
  return logs
    .filter(
      (log) =>
        filters.category === "all" || categoryOf(log) === filters.category,
    )
    .filter((log) => filters.userId === "all" || log.userId === filters.userId)
    .filter(
      (log) =>
        !query ||
        `${log.action} ${log.details} ${log.taskKey ?? ""} ${log.user?.name ?? ""}`
          .toLowerCase()
          .includes(query),
    );
};

export const groupActivity = (logs: ActivityLog[]): ActivityGroup[] =>
  Array.from(
    logs
      .reduce((groups, log) => {
        const date = new Date(log.timestamp);
        const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        const today = new Date();
        const yesterday = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() - 1,
        );
        const label =
          date.toDateString() === today.toDateString()
            ? "Today"
            : date.toDateString() === yesterday.toDateString()
              ? "Yesterday"
              : formatPersianDate(date, {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                });
        groups.set(key, {
          label,
          date: key,
          items: [...(groups.get(key)?.items ?? []), log],
        });
        return groups;
      }, new Map<string, ActivityGroup>())
      .values(),
  );
