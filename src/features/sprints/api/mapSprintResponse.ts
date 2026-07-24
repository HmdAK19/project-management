import type { SprintApiResponse } from "@features/sprints/types";
import type { Sprint, SprintStatus } from "@features/sprints/types";
import type { TaskPriority, TaskStatus } from "@features/tasks/types";
import { normalizeTaskLabels } from "@features/tasks/domain/normalizeTaskLabels";

const statusMap: Record<SprintApiResponse["status"], SprintStatus> = {
  ACTIVE: "active",
  FUTURE: "future",
  COMPLETED: "completed",
};

export const mapSprintResponse = (sprint: SprintApiResponse): Sprint => ({
  id: sprint.id,
  projectId: sprint.projectId ?? undefined,
  name: sprint.name,
  status: statusMap[sprint.status],
  startDate: sprint.startDate?.slice(0, 10),
  endDate: sprint.endDate?.slice(0, 10),
  goal: sprint.goal ?? undefined,
  tasks: (sprint.tasks ?? []).map((task) => ({
    id: task.id,
    key: task.key,
    title: task.title,
    description: task.description || undefined,
    status: (task.status === "IN_REVIEW" ? "review" : task.status.toLowerCase()) as TaskStatus,
    priority: (task.priority === "CRITICAL" ? "urgent" : task.priority.toLowerCase()) as TaskPriority,
    sprintId: task.sprintId || sprint.id,
    assigneeName: task.assignee?.name,
    assigneeId: task.assigneeId ?? undefined,
    dueDate: task.dueDate || undefined,
    labels: normalizeTaskLabels(task.labels),
  })),
  createdAt: sprint.createdAt,
  updatedAt: sprint.updatedAt,
});
