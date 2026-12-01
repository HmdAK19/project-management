import axiosClient from "@shared/api/axios";

import { boardEndpoints, mapBoardResponse } from "../api";
import type {
  Board,
  BoardApiResponse,
  CreateBoardRequest,
  CreatedBoardResponse,
  FavoriteBoardResponse,
  UpdateBoardRequest,
  BoardListResponse,
} from "../types";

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
    { title: data.title, description: data.description },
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
