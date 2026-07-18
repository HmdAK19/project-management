import axiosClient from "@/shared/api/axios/axiosClient";
import { columnEndpoints } from "@features/columns/api/endpoints";
import type {
  Column,
  CreateColumnRequest,
  UpdateColumnRequest,
  MoveColumnRequest,
} from "@features/columns/types";

export const columnService = {
  async getColumns(projectId: string, boardId: string): Promise<Column[]> {
    const response = await axiosClient.get<Column[]>(columnEndpoints.root(projectId, boardId));
    return response.data;
  },

  async createColumn(data: CreateColumnRequest): Promise<Column> {
    const response = await axiosClient.post<Column>(
      columnEndpoints.root(data.projectId, data.boardId),
      data,
    );
    return response.data;
  },

  async updateColumn(data: UpdateColumnRequest): Promise<Column> {
    const { id, boardId, projectId, ...payload } = data;
    if (!projectId || !boardId) {
      throw new Error("projectId and boardId are required to update a column");
    }
    const response = await axiosClient.patch<Column>(
      columnEndpoints.byId(projectId, boardId, id),
      payload,
    );
    return response.data;
  },

  async deleteColumn(projectId: string, boardId: string, columnId: string): Promise<void> {
    await axiosClient.delete(columnEndpoints.byId(projectId, boardId, columnId));
  },

  async moveColumn(data: MoveColumnRequest): Promise<Column[]> {
    const response = await axiosClient.post<Column[]>(
      columnEndpoints.move(data.projectId, data.boardId, data.columnId),
      { order: data.destinationIndex },
    );
    return response.data;
  },
};