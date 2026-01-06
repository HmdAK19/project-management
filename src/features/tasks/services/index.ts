import type { QueryFunctionContext } from "@tanstack/react-query";
import type {
  CreateTaskRequest,
  CreateTaskResponse,
  DeleteTaskRequest,
  DeleteTaskResponse,
  GetTasksResponse,
  UpdateTaskRequest,
} from "@features/tasks/types";
import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export const PAGE_SIZE = 10;

export const getTasks =
  (projectId: string, boardId: string, columnId: string) =>
  async ({ pageParam }: QueryFunctionContext): Promise<GetTasksResponse> => {
    const pParam = (pageParam as number) || 1;
    const response: GetTasksResponse = await axiosClient.get(
      `${ENDPOINTS.TASKS.ROOT(
        projectId,
        boardId,
        columnId
      )}?page=${pParam}&limit=${PAGE_SIZE}`
    );
    return response;
  };

export const createTask = ({
  projectId,
  boardId,
  columnId,
  data,
}: CreateTaskRequest): Promise<CreateTaskResponse> =>
  axiosClient.post(ENDPOINTS.TASKS.ROOT(projectId, boardId, columnId), data);

export const updateTask = ({
  projectId,
  boardId,
  columnId,
  taskId,
  data,
}: UpdateTaskRequest): Promise<CreateTaskResponse> =>
  axiosClient.put(
    ENDPOINTS.TASKS.BY_ID(projectId, boardId, columnId, taskId),
    data
  );

export const deleteTask = ({
  projectId,
  boardId,
  columnId,
  taskId,
}: DeleteTaskRequest): Promise<DeleteTaskResponse> =>
  axiosClient.delete(
    ENDPOINTS.TASKS.BY_ID(projectId, boardId, columnId, taskId)
  );
