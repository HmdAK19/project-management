import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type {
  Board,
  CreateBoardRequest,
  UpdateBoardRequest,
  BoardListResponse,
} from "@features/boards/types";

// Board Services
export const boardService = {
  // Get all boards for a project
  getBoards: async (projectId: string): Promise<BoardListResponse> => {
    const response = await axiosClient.get<BoardListResponse>(
      ENDPOINTS.BOARDS.ROOT(projectId)
    );
    return response.data;
  },

  // Get single board with columns and tasks
  getBoard: async (boardId: string): Promise<Board> => {
    const response = await axiosClient.get<Board>(ENDPOINTS.BOARDS.BY_ID(boardId));
    return response.data;
  },

  // Create new board
  createBoard: async (data: CreateBoardRequest): Promise<Board> => {
    const response = await axiosClient.post<Board>(
      ENDPOINTS.BOARDS.ROOT(data.projectId),
      data
    );
    return response.data;
  },

  // Update board
  updateBoard: async (data: UpdateBoardRequest): Promise<Board> => {
    const { id, ...updateData } = data;
    const response = await axiosClient.patch<Board>(ENDPOINTS.BOARDS.BY_ID(id), updateData);
    return response.data;
  },

  // Delete board
  deleteBoard: async (id: string): Promise<void> => {
    await axiosClient.delete(ENDPOINTS.BOARDS.BY_ID(id));
  },

  // Toggle favorite
  toggleFavorite: async (id: string): Promise<Board> => {
    const response = await axiosClient.post<Board>(
      `${ENDPOINTS.BOARDS.BY_ID(id)}/favorite`
    );
    return response.data;
  },
};
