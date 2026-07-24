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
