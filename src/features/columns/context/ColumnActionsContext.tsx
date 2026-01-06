import { createContext } from "react";

export interface ColumnActions {
  createColumn(name: string): void;
  updateColumn(columnId: string, name: string): void;
  deleteColumn(columnId: string): void;

  createTask(columnId: string, title: string): void;
  updateTask(columnId: string, taskId: string, title: string): void;
  deleteTask(columnId: string, taskId: string): void;
}

export const ColumnActionsContext = createContext<ColumnActions | null>(null);
