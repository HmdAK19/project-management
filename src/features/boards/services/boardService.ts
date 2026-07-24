import axiosClient from "@shared/api/axios/axiosClient";
import { boardEndpoints } from "@features/boards/api/endpoints";
import type { BoardApiResponse } from "@features/boards/api/contracts";
import { mapBoardResponse } from "@features/boards/api/mapBoardResponse";
import type {
  Board,
  CreateBoardRequest,
  UpdateBoardRequest,
  BoardListResponse,
} from "@features/boards/types";

interface FavoriteBoardResponse {
  id: string;
  isFavorite: boolean;
}

interface CreatedBoardResponse {
  id: string;
}

export const getBoards = async (
  projectId: string,
): Promise<BoardListResponse> => {
  const response = await axiosClient.get<BoardListResponse>(
    boardEndpoints.root(projectId),
  );
  return response.data;
};

export const getBoard = async (boardId: string): Promise<Board> => {
  const response = await axiosClient.get<BoardApiResponse>(
    boardEndpoints.byId(boardId),
  );
  return mapBoardResponse(response.data);
};

export const createBoard = async (
  data: CreateBoardRequest,
): Promise<CreatedBoardResponse> => {
  const response = await axiosClient.post<CreatedBoardResponse>(
    boardEndpoints.root(data.projectId),
    data,
  );
  return response.data;
};

export const updateBoard = async (data: UpdateBoardRequest): Promise<void> => {
  const { id, title, description } = data;
  await axiosClient.put(boardEndpoints.byId(id), {
    name: title,
    description,
  });
};

export const deleteBoard = async (id: string): Promise<void> => {
  await axiosClient.delete(boardEndpoints.byId(id));
};

export const toggleBoardFavorite = async (
  id: string,
): Promise<FavoriteBoardResponse> => {
  const response = await axiosClient.post<FavoriteBoardResponse>(
    boardEndpoints.favorite(id),
  );
  return response.data;
};
