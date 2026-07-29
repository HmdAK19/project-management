import type { Board, BoardSprintFilter } from "@features/boards/types";

export const filterBoardBySprint = (
  board: Board,
  filter: BoardSprintFilter,
  activeSprintId?: string,
): Board => {
  if (filter === "all") return board;

  const sprintId =
    filter === "active"
      ? activeSprintId
      : filter.startsWith("sprint:")
        ? filter.slice(7)
        : undefined;

  return {
    ...board,
    columns: board.columns.map((column) => ({
      ...column,
      tasks: column.tasks.filter((task) =>
        filter === "backlog"
          ? !task.sprintId
          : Boolean(sprintId) && task.sprintId === sprintId,
      ),
    })),
  };
};
