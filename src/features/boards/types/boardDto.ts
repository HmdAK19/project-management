import type { MutationOptions } from "@/shared/api/types";
import type { Board } from "./boardModel";

export type GetBoardsResponse = {
  data: Board[];
  hasNextPage: boolean;
  limit: number;
  page: number;
  totalCount: number;
};

export type CreateBoardRequest = {
  projectId: string;
  data: Pick<Board, "name">;
  options?: MutationOptions<void>;
};

export type UpdateBoardRequest = {
  boardId: string;
  data: Pick<Board, "name">;
  options?: MutationOptions<void>;
};

export type CreateBoardResponse = Board;

export type DeleteBoardRequest = {
  boardId: string;
  projectId: string;
  options?: MutationOptions<void>;
};

export type DeleteBoardResponse = Pick<Board, "id">;

