import type { Column, CreateColumnRequest } from "@features/columns";
import type { CreateTaskRequest, Task } from "@features/tasks";

import type { Board } from "./board";
import type { CreateBoardRequest } from "./boards-api";

export interface BoardTaskController {
  editor: {
    open: boolean;
    task: Task | null;
    column: Column | null;
    loading: boolean;
    close: () => void;
    submit: (data: CreateTaskRequest) => void;
  };
  deletion: {
    target: Task | null;
    loading: boolean;
    request: (task: Task) => void;
    close: () => void;
    confirm: () => void;
  };
  openCreate: (column: Column) => void;
  openEdit: (task: Task) => void;
}

export interface BoardColumnController {
  editor: {
    open: boolean;
    column: Column | null;
    loading: boolean;
    openCreate: () => void;
    openEdit: (column: Column) => void;
    close: () => void;
    submit: (data: CreateColumnRequest) => void;
  };
  deletion: {
    target: Column | null;
    loading: boolean;
    request: (column: Column) => void;
    close: () => void;
    confirm: () => void;
  };
}

export interface BoardDialogController {
  editor: {
    mode: "create" | "edit" | null;
    openCreate: () => void;
    openEdit: () => void;
    close: () => void;
    submit: (data: CreateBoardRequest) => void;
    loading: boolean;
  };
  deletion: {
    open: boolean;
    request: () => void;
    close: () => void;
    confirm: () => void;
    loading: boolean;
  };
  toggleFavorite: () => void;
  busy: boolean;
}

export interface UseBoardDialogControllerOptions {
  projectId: string;
  board?: Board;
  boards: Board[];
  onSelect: (boardId: string) => void;
  onClearSelection: () => void;
}
