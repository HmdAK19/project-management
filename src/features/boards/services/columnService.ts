import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type {
  Column,
  CreateColumnRequest,
  UpdateColumnRequest,
  MoveColumnRequest,
} from "@features/boards/types";

// Column Services
export const columnService = {
  // Get all columns for a board
  getColumns: async (projectId: string, boardId: string): Promise<Column[]> => {
    const response = await axiosClient.get<Column[]>(
      ENDPOINTS.COLUMNS.ROOT(projectId, boardId)
    );
    return response.data;
  },

  // Create new column
  createColumn: async (data: CreateColumnRequest): Promise<Column> => {
    const response = await axiosClient.post<Column>(
      ENDPOINTS.COLUMNS.ROOT(data.projectId, data.boardId),
      data
    );
    return response.data;
  },

  // Update column
  updateColumn: async (data: UpdateColumnRequest): Promise<Column> => {
    const { id, boardId, projectId, ...updateData } = data;
    const response = await axiosClient.patch<Column>(
      ENDPOINTS.COLUMNS.BY_ID(projectId, boardId, id),
      updateData
    );
    return response.data;
  },

  // Delete column
  deleteColumn: async (
    projectId: string,
    boardId: string,
    columnId: string
  ): Promise<void> => {
    await axiosClient.delete(
      ENDPOINTS.COLUMNS.BY_ID(projectId, boardId, columnId)
    );
  },

  // Move column (reorder)
  moveColumn: async (data: MoveColumnRequest): Promise<Column[]> => {
    const response = await axiosClient.post<Column[]>(
      `${ENDPOINTS.COLUMNS.BY_ID(data.boardId, data.boardId, data.columnId)}/move`,
      { order: data.order }
    );
    return response.data;
  },
};
