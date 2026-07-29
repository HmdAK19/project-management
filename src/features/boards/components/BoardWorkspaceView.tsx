import { Box } from "@mui/material";

import type { Board, BoardSprintFilter } from "@features/boards/types";
import type { Column } from "@features/columns";
import type { Sprint } from "@features/sprints";
import type { Task } from "@features/tasks";
import { BoardCanvas } from "./BoardCanvas";
import { BoardSprintFilterBar } from "./BoardSprintFilterBar";
import { BoardToolbar } from "./BoardToolbar";
import { componentStyles } from "./BoardWorkspaceView.styles";

interface BoardWorkspaceViewProps {
  board: Board;
  boards: Board[];
  busy: boolean;
  canManageBoard: boolean;
  canManageTasks: boolean;
  filteredBoard: Board;
  filter: BoardSprintFilter;
  sprints: Sprint[];
  totalTaskCount: number;
  visibleTaskCount: number;
  onAddColumn: () => void;
  onAddTask: (column: Column) => void;
  onCreateBoard: () => void;
  onDeleteBoard: () => void;
  onDeleteColumn: (column: Column) => void;
  onDeleteTask: (task: Task) => void;
  onEditBoard: () => void;
  onEditColumn: (column: Column) => void;
  onEditTask: (task: Task) => void;
  onFilterChange: (filter: BoardSprintFilter) => void;
  onMoveColumn: (
    columnId: string,
    sourceIndex: number,
    destinationIndex: number,
  ) => void;
  onMoveTask: (
    taskId: string,
    sourceColumnId: string,
    destinationColumnId: string,
    sourceIndex: number,
    destinationIndex: number,
  ) => void;
  onSelectBoard: (boardId: string) => void;
  onToggleFavorite: () => void;
}

export const BoardWorkspaceView = ({
  board,
  boards,
  busy,
  canManageBoard,
  canManageTasks,
  filteredBoard,
  filter,
  sprints,
  totalTaskCount,
  visibleTaskCount,
  onAddColumn,
  onAddTask,
  onCreateBoard,
  onDeleteBoard,
  onDeleteColumn,
  onDeleteTask,
  onEditBoard,
  onEditColumn,
  onEditTask,
  onFilterChange,
  onMoveColumn,
  onMoveTask,
  onSelectBoard,
  onToggleFavorite,
}: BoardWorkspaceViewProps) => (
  <Box sx={componentStyles.root}>
    <BoardToolbar
      boards={boards}
      board={board}
      busy={busy}
      onSelect={onSelectBoard}
      onCreate={canManageBoard ? onCreateBoard : undefined}
      onEdit={canManageBoard ? onEditBoard : undefined}
      onDelete={canManageBoard ? onDeleteBoard : undefined}
      onToggleFavorite={canManageBoard ? onToggleFavorite : undefined}
    />
    <BoardSprintFilterBar
      value={filter}
      sprints={sprints}
      visibleCount={visibleTaskCount}
      totalCount={totalTaskCount}
      onChange={onFilterChange}
    />
    <Box sx={componentStyles.canvas}>
      <BoardCanvas
        board={filteredBoard}
        taskDragDisabled={!canManageTasks || filter !== "all"}
        columnDragDisabled={!canManageBoard}
        onMoveTask={onMoveTask}
        onMoveColumn={onMoveColumn}
        onAddColumn={canManageBoard ? onAddColumn : undefined}
        onEditColumn={canManageBoard ? onEditColumn : undefined}
        onDeleteColumn={canManageBoard ? onDeleteColumn : undefined}
        onAddTask={canManageTasks ? onAddTask : undefined}
        onEditTask={canManageTasks ? onEditTask : undefined}
        onDeleteTask={canManageTasks ? onDeleteTask : undefined}
      />
    </Box>
  </Box>
);
