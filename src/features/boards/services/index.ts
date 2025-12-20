import type { QueryFunctionContext } from "@tanstack/react-query";
import type {
  CreateBoardRequest,
  CreateBoardResponse,
  DeleteBoardRequest,
  DeleteBoardResponse,
  GetBoardsResponse,
  UpdateBoardRequest,
} from "@features/boards/types";
import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";

export const PAGE_SIZE = 10;

export const getBoards =
  (projectId: string) =>
  async ({ pageParam }: QueryFunctionContext): Promise<GetBoardsResponse> => {
    const pParam = (pageParam as number) || 1;
    const response: GetBoardsResponse = await axiosClient.get(
      `${ENDPOINTS.BOARDS.ROOT(projectId)}?page=${pParam}&limit=${PAGE_SIZE}`
    );
    return response;
  };

export const createBoard = ({
  projectId,
  data,
}: CreateBoardRequest): Promise<CreateBoardResponse> =>
  axiosClient.post(ENDPOINTS.BOARDS.ROOT(projectId), data);

export const updateBoard = ({
  boardId,
  data,
}: UpdateBoardRequest): Promise<CreateBoardResponse> =>
  axiosClient.put(ENDPOINTS.BOARDS.BY_ID(boardId), data);

export const deleteBoard = ({
  boardId,
}: DeleteBoardRequest): Promise<DeleteBoardResponse> =>
  axiosClient.delete(ENDPOINTS.BOARDS.BY_ID(boardId));
