import type { Column } from "@features/columns/types";

export type BoardType = "kanban" | "scrum" | "backlog";

export interface Board {
  id: string;
  title: string;
  description?: string;
  type: BoardType;
  projectId: string;
  columns: Column[];
  isFavorite: boolean;
  backgroundColor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBoardRequest {
  title: string;
  description?: string;
  type?: BoardType;
  projectId: string;
  backgroundColor?: string;
}

export interface UpdateBoardRequest extends Partial<CreateBoardRequest> {
  id: string;
}

export interface BoardListResponse {
  boards: Board[];
  total: number;
}