import type { Board } from "../types";

export const getBoardTaskCount = (board?: Board) =>
  board?.columns.reduce((total, column) => total + column.tasks.length, 0) ?? 0;
