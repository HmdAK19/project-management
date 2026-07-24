import axiosClient from "@shared/api/axios/axiosClient";
import { taskEndpoints } from "@features/tasks/api";
import type {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  MoveTaskRequest,
  SprintTask,
  SprintTaskPayload,
  UpdateSprintTaskPayload,
} from "@features/tasks/types";
import { normalizeTaskLabels } from "@features/tasks/domain/normalizeTaskLabels";
import type { PaginatedResponse } from "@shared/api/types";
import { DEFAULT_PAGE_SIZE } from "@shared/api/constants";

const toApiPriority = (priority: CreateTaskRequest["priority"]) =>
  priority === "urgent" ? "CRITICAL" : priority?.toUpperCase();

const toApiStatus = (status: CreateTaskRequest["status"]) =>
  status === "review" ? "IN_REVIEW" : status.toUpperCase();

const fromApiStatus = (status: string): SprintTask["status"] => {
  if (status === "IN_REVIEW") return "review";
  return status.toLowerCase() as SprintTask["status"];
};

const fromApiPriority = (priority: string): SprintTask["priority"] =>
  priority === "CRITICAL"
    ? "urgent"
    : priority.toLowerCase() as SprintTask["priority"];

interface SprintTaskApiResponse {
  id: string;
  key: string;
  title: string;
  description?: string | null;
  priority: string;
  status: string;
  sprintId?: string | null;
  assignee?: { name: string } | null;
  assigneeId?: string | null;
  dueDate?: string | null;
  labels?: unknown;
}

const mapSprintTask = (task: SprintTaskApiResponse): SprintTask => ({
  id: task.id,
  key: task.key,
  title: task.title,
  description: task.description || undefined,
  priority: fromApiPriority(task.priority),
  status: fromApiStatus(task.status),
  sprintId: task.sprintId || undefined,
  assigneeName: task.assignee?.name,
  assigneeId: task.assigneeId || undefined,
  dueDate: task.dueDate || undefined,
  labels: normalizeTaskLabels(task.labels),
});

export const bulkMoveTasksToSprint = async (projectId: string, taskIds: string[], sprintId?: string): Promise<void> => {
    await axiosClient.post(taskEndpoints.bulkSprint, { projectId, taskIds, sprintId: sprintId || null });
};
export const getBacklogTasks = async (
  projectId: string,
  page: number,
): Promise<PaginatedResponse<SprintTask>> => {
    const response = await axiosClient.get<PaginatedResponse<SprintTaskApiResponse>>(taskEndpoints.root, {
      params: {
        projectId,
        sprintId: "backlog",
        page,
        limit: DEFAULT_PAGE_SIZE,
      },
    });
    return {
      ...response.data,
      data: response.data.data.map(mapSprintTask),
    };
};

export const createSprintTask = async (data: SprintTaskPayload): Promise<void> => {
    await axiosClient.post(taskEndpoints.root, {
      ...data,
      priority: toApiPriority(data.priority),
      status: toApiStatus(data.status),
      type: "TASK",
    });
};

export const updateSprintTask = async (data: UpdateSprintTaskPayload): Promise<void> => {
    const { id, ...payload } = data;
    await axiosClient.put(taskEndpoints.byId(id), {
      ...payload,
      priority: toApiPriority(payload.priority),
      status: toApiStatus(payload.status),
      sprintId: payload.sprintId || null,
    });
};

export const moveTaskToSprint = async (taskId: string, sprintId?: string): Promise<void> => {
    await axiosClient.put(taskEndpoints.byId(taskId), { sprintId: sprintId || null });
};

export const deleteSprintTask = async (taskId: string): Promise<void> => {
    await axiosClient.delete(taskEndpoints.byId(taskId));
};
export const getTasks = async (projectId: string, boardId: string, columnId: string): Promise<Task[]> => {
    const response = await axiosClient.get<Task[]>(taskEndpoints.root, {
      params: { projectId, boardId, columnId },
    });
    return response.data;
};

export const createTask = async (data: CreateTaskRequest): Promise<void> => {
    await axiosClient.post(
      taskEndpoints.root,
      {
        title: data.title,
        description: data.description,
        priority: toApiPriority(data.priority),
        status: toApiStatus(data.status),
        type: "TASK",
        assigneeId: data.assigneeId,
        reporterId: data.reporterId,
        sprintId: data.sprintId,
        projectId: data.projectId,
        boardId: data.boardId,
        columnId: data.columnId,
        dueDate: data.dueDate,
        labels: data.labels,
      },
    );
};

export const updateTask = async (data: UpdateTaskRequest): Promise<void> => {
    const { id, projectId, boardId, columnId, ...payload } = data;
    if (!projectId || !boardId || !columnId) {
      throw new Error("projectId, boardId and columnId are required to update a task");
    }
    await axiosClient.put(
      taskEndpoints.byId(id),
      {
        ...payload,
        priority: payload.priority
          ? toApiPriority(payload.priority)
          : undefined,
        status: payload.status ? toApiStatus(payload.status) : undefined,
      },
    );
};

export const deleteTask = async (_projectId: string, _boardId: string, _columnId: string, taskId: string): Promise<void> => {
    await axiosClient.delete(taskEndpoints.byId(taskId));
};

export const moveTask = async (data: MoveTaskRequest): Promise<void> => {
    await axiosClient.patch(
      taskEndpoints.move(data.taskId),
      {
        targetColumnId: data.destinationColumnId,
        targetOrder: data.destinationIndex,
      },
    );
};

export const assignTask = async (
    _projectId: string,
    _boardId: string,
    _columnId: string,
    taskId: string,
    assigneeId: string | null,
  ): Promise<Task> => {
    const response = await axiosClient.put<Task>(
      taskEndpoints.byId(taskId),
      { assigneeId },
    );
    return response.data;
};
