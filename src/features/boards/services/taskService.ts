import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  MoveTaskRequest,
} from "@features/boards/types";

// Task Services
export const taskService = {
  // Get all tasks for a column
  getTasks: async (
    projectId: string,
    boardId: string,
    columnId: string
  ): Promise<Task[]> => {
    const response = await axiosClient.get<Task[]>(
      ENDPOINTS.TASKS.ROOT(projectId, boardId, columnId)
    );
    return response.data;
  },

  // Create new task
  createTask: async (data: CreateTaskRequest): Promise<Task> => {
    const response = await axiosClient.post<Task>(
      ENDPOINTS.TASKS.ROOT(data.projectId, data.boardId, data.columnId),
      data
    );
    return response.data;
  },

  // Update task
  updateTask: async (data: UpdateTaskRequest): Promise<Task> => {
    const { id, boardId, columnId, ...updateData } = data;
    const response = await axiosClient.patch<Task>(
      ENDPOINTS.TASKS.BY_ID(data.projectId || "", boardId, columnId, id),
      updateData
    );
    return response.data;
  },

  // Delete task
  deleteTask: async (
    projectId: string,
    boardId: string,
    columnId: string,
    taskId: string
  ): Promise<void> => {
    await axiosClient.delete(
      ENDPOINTS.TASKS.BY_ID(projectId, boardId, columnId, taskId)
    );
  },

  // Move task (within or between columns)
  moveTask: async (data: MoveTaskRequest): Promise<Task[]> => {
    const response = await axiosClient.post<Task[]>(
      `${ENDPOINTS.TASKS.BY_ID(
        data.taskId,
        data.sourceColumnId,
        data.destinationColumnId,
        data.taskId
      )}/move`,
      {
        sourceColumnId: data.sourceColumnId,
        destinationColumnId: data.destinationColumnId,
        order: data.destinationIndex,
      }
    );
    return response.data;
  },

  // Assign user to task
  assignTask: async (
    projectId: string,
    boardId: string,
    columnId: string,
    taskId: string,
    assigneeId: string | null
  ): Promise<Task> => {
    const response = await axiosClient.post<Task>(
      `${ENDPOINTS.TASKS.BY_ID(projectId, boardId, columnId, taskId)}/assign`,
      { assigneeId }
    );
    return response.data;
  },
};
