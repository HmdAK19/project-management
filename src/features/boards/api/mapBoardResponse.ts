import type { BoardApiResponse, BoardApiTask } from "@features/boards/types";
import type { Board } from "@features/boards/types";
import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "@features/tasks/types";

const STATUS_MAP: Record<string, TaskStatus> = {
  BACKLOG: "backlog",
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  IN_REVIEW: "review",
  DONE: "done",
};

const PRIORITY_MAP: Record<string, TaskPriority> = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  CRITICAL: "urgent",
};

const parseLabels = (labels: BoardApiTask["labels"]): string[] => {
  if (Array.isArray(labels)) return labels;
  if (!labels) return [];

  try {
    const parsed: unknown = JSON.parse(labels);
    return Array.isArray(parsed)
      ? parsed.filter((label): label is string => typeof label === "string")
      : [];
  } catch {
    return [];
  }
};

const mapTask = (
  task: BoardApiTask,
  columnId: string,
  boardId: string,
  fallbackOrder: number,
): Task => ({
  id: task.id,
  title: task.title,
  description: task.description,
  priority: PRIORITY_MAP[task.priority] ?? "medium",
  status: STATUS_MAP[task.status] ?? "todo",
  columnId,
  boardId,
  projectId: task.projectId,
  assigneeId: task.assigneeId ?? undefined,
  assigneeName: task.assignee?.name,
  sprintId: task.sprintId ?? undefined,
  sprintName: task.sprint?.name,
  dueDate: task.dueDate ?? undefined,
  labels: parseLabels(task.labels),
  order: task.order ?? fallbackOrder,
  createdAt: task.createdAt,
  updatedAt: task.updatedAt,
});

export const mapBoardResponse = (response: BoardApiResponse): Board => ({
  id: response.id,
  title: response.name,
  description: response.description ?? undefined,
  type: "kanban",
  projectId: response.projectId,
  columns: response.columns.map((column) => {
    const columnTasks = response.tasks
      .filter((task) =>
        task.columnId
          ? task.columnId === column.id
          : task.status === column.status,
      )
      .sort((left, right) => (left.order ?? 0) - (right.order ?? 0));

    return {
      id: column.id,
      title: column.name,
      boardId: column.boardId,
      projectId: response.projectId,
      status: STATUS_MAP[column.status] ?? "todo",
      order: column.order,
      tasks: columnTasks.map((task, index) =>
        mapTask(task, column.id, response.id, index),
      ),
      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }),
  isFavorite: response.isFavorite ?? false,
  createdAt: response.createdAt,
  updatedAt: response.updatedAt,
});
