import type { SprintApiResponse } from "./contracts";
import type { Sprint, SprintStatus } from "@features/sprints/types";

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
    status: task.status,
    priority: task.priority,
    assigneeName: task.assignee?.name,
  })),
  createdAt: sprint.createdAt,
  updatedAt: sprint.updatedAt,
});
