import type { Column } from "./column";

export interface CreateColumnRequest {
  title: string;
  boardId: string;
  projectId: string;
  color?: string;
}

export interface UpdateColumnRequest extends Partial<CreateColumnRequest> {
  id: string;
}

export interface MoveColumnRequest {
  columnId: string;
  projectId: string;
  boardId: string;
  sourceIndex: number;
  destinationIndex: number;
}

export interface ColumnListResponse {
  columns: Column[];
  total: number;
}
