import type { Board } from "@features/boards/types";
import type { MoveTaskRequest } from "@features/tasks/types";

export const reorderBoardTasks = (
  board: Board,
  move: MoveTaskRequest,
): Board => {
  const sourceColumn = board.columns.find(
    (column) => column.id === move.sourceColumnId,
  );
  const task = sourceColumn?.tasks[move.sourceIndex];

  if (!sourceColumn || !task || task.id !== move.taskId) return board;

  if (move.sourceColumnId === move.destinationColumnId) {
    const tasks = [...sourceColumn.tasks];
    const [movedTask] = tasks.splice(move.sourceIndex, 1);
    tasks.splice(move.destinationIndex, 0, movedTask);

    return {
      ...board,
      columns: board.columns.map((column) =>
        column.id === sourceColumn.id ? { ...column, tasks } : column,
      ),
    };
  }

  return {
    ...board,
    columns: board.columns.map((column) => {
      if (column.id === move.sourceColumnId) {
        return {
          ...column,
          tasks: column.tasks.filter((candidate) => candidate.id !== task.id),
        };
      }

      if (column.id === move.destinationColumnId) {
        const tasks = [...column.tasks];
        tasks.splice(move.destinationIndex, 0, {
          ...task,
          columnId: move.destinationColumnId,
        });
        return { ...column, tasks };
      }

      return column;
    }),
  };
};
