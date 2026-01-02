import type { MutationOptions } from "@/shared/api/types";
import type { Column } from "./columnModel";

export type GetColumnsResponse = Column[];

export type CreateColumnRequest = {
  projectId: string;
  boardId: string;
  data: Pick<Column, "name">;
  options?: MutationOptions<void>;
};

export type UpdateColumnRequest = {
  projectId: string;
  boardId: string;
  columnId: string;
  data: Pick<Column, "name">;
  options?: MutationOptions<void>;
};

export type CreateColumnResponse = Column;

export type DeleteColumnRequest = {
  projectId: string;
  boardId: string;
  columnId: string;
  options?: MutationOptions<void>;
};

export type DeleteColumnResponse = Pick<Column, "id">;
