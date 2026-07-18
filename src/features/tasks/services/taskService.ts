import axiosClient from "@/shared/api/axios/axiosClient";
import { taskEndpoints } from "@features/tasks/api/endpoints";
import type {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  MoveTaskRequest,
} from "@features/tasks/types";

const toApiPriority = (priority: CreateTaskRequest["priority"]) =>
  priority === "urgent" ? "CRITICAL" : priority?.toUpperCase();

const toApiStatus = (status: CreateTaskRequest["status"]) =>
  status === "review" ? "IN_REVIEW" : status.toUpperCase();

export const taskService = {
  async getTasks(projectId: string, boardId: string, columnId: string): Promise<Task[]> {
    const response = await axiosClient.get<Task[]>(taskEndpoints.root, {
      params: { projectId, boardId, columnId },
    });
    return response.data;
  },

  async createTask(data: CreateTaskRequest): Promise<void> {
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
        projectId: data.projectId,
        boardId: data.boardId,
        columnId: data.columnId,
        dueDate: data.dueDate,
        labels: data.labels,
      },
    );
  },

  async updateTask(data: UpdateTaskRequest): Promise<void> {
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
  },

  async deleteTask(_projectId: string, _boardId: string, _columnId: string, taskId: string): Promise<void> {
    await axiosClient.delete(taskEndpoints.byId(taskId));
  },

  async moveTask(data: MoveTaskRequest): Promise<void> {
    await axiosClient.patch(
      taskEndpoints.move(data.taskId),
      {
        targetColumnId: data.destinationColumnId,
        targetOrder: data.destinationIndex,
      },
    );
  },

  async assignTask(
    _projectId: string,
    _boardId: string,
    _columnId: string,
    taskId: string,
    assigneeId: string | null,
  ): Promise<Task> {
    const response = await axiosClient.post<Task>(
      taskEndpoints.assign(taskId),
      { assigneeId },
    );
    return response.data;
  },
};
