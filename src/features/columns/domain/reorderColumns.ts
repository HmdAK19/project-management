import type { Column, MoveColumnRequest } from "../types";

export const reorderColumns = (
  columns: Column[],
  move: Pick<MoveColumnRequest, "sourceIndex" | "destinationIndex">,
) => {
  if (
    move.sourceIndex < 0 ||
    move.sourceIndex >= columns.length ||
    move.destinationIndex < 0 ||
    move.destinationIndex >= columns.length
  ) {
    return columns;
  }

  const reordered = [...columns];
  const [moved] = reordered.splice(move.sourceIndex, 1);
  if (!moved) return columns;

  reordered.splice(move.destinationIndex, 0, moved);
  return reordered.map((column, order) => ({ ...column, order }));
};
