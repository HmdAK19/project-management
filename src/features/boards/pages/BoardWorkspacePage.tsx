import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
} from "@mui/material";
import { Kanban, Plus } from "lucide-react";
import {
  BoardCanvas,
  BoardDialog,
  BoardToolbar,
  BoardSprintFilterBar,
  BoardWorkspaceSkeleton,
} from "@features/boards/components";
import { TaskDialog } from "@features/tasks/components";
import { ColumnDialog } from "@features/columns/components";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import { LoadingTransition } from "@shared/components";
import {
  useBoard,
  useCreateBoard,
  useDeleteBoard,
  useToggleFavorite,
  useUpdateBoard,
} from "@features/boards/hooks/useBoard";
import { useBoardSelection } from "@features/boards/hooks/useBoardSelection";
import {
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
  useMoveTask,
} from "@features/tasks/hooks/useTask";
import {
  useCreateColumn,
  useUpdateColumn,
  useDeleteColumn,
  useMoveColumn,
} from "@features/columns/hooks/useColumn";
import type { CreateBoardRequest } from "@features/boards/types";
import type { Task, CreateTaskRequest } from "@features/tasks/types";
import type { Column as ColumnType, CreateColumnRequest } from "@features/columns/types";
import { useAuth } from "@features/auth/hooks";
import { useSprints } from "@features/sprints/hooks";
import { filterBoardBySprint, type BoardSprintFilter } from "@features/boards/domain/filterBoardBySprint";

export const BoardWorkspacePage = () => {
  const { user } = useAuth();
  const { projectId, boardId } = useParams<{
    projectId: string;
    boardId: string;
  }>();
  const {
    boards,
    boardsQuery,
    selectedBoardId,
    selectBoard,
    clearSelection,
  } = useBoardSelection(projectId || "", boardId);

  const { data: board, isLoading, error } = useBoard(selectedBoardId || "");
  const createBoard = useCreateBoard(projectId || "");
  const updateBoard = useUpdateBoard(projectId || "");
  const deleteBoard = useDeleteBoard(projectId || "");
  const createTask = useCreateTask(projectId || "", selectedBoardId || "");
  const updateTask = useUpdateTask(projectId || "", selectedBoardId || "");
  const deleteTask = useDeleteTask(projectId || "", selectedBoardId || "");
  const moveTask = useMoveTask(projectId || "", selectedBoardId || "");
  const createColumn = useCreateColumn(projectId || "", selectedBoardId || "");
  const updateColumn = useUpdateColumn(projectId || "", selectedBoardId || "");
  const deleteColumn = useDeleteColumn(projectId || "", selectedBoardId || "");
  const moveColumn = useMoveColumn(projectId || "", selectedBoardId || "");
  const toggleFavorite = useToggleFavorite(projectId || "");
  const sprintsQuery = useSprints(projectId || "");
  const [sprintFilter, setSprintFilter] = useState<BoardSprintFilter>("all");

  // Dialog states
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [columnDialogOpen, setColumnDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedColumn, setSelectedColumn] = useState<ColumnType | null>(null);
  const [targetColumn, setTargetColumn] = useState<ColumnType | null>(null);
  const [boardDialogMode, setBoardDialogMode] = useState<
    "create" | "edit" | null
  >(null);
  const [boardDeleteOpen, setBoardDeleteOpen] = useState(false);

  const activeSprint = sprintsQuery.data?.find((sprint) => sprint.status === "active");
  const filteredBoard = useMemo(
    () => board ? filterBoardBySprint(board, sprintFilter, activeSprint?.id) : undefined,
    [activeSprint?.id, board, sprintFilter],
  );
  const totalTaskCount = board?.columns.reduce((total, column) => total + column.tasks.length, 0) ?? 0;
  const visibleTaskCount = filteredBoard?.columns.reduce((total, column) => total + column.tasks.length, 0) ?? 0;

  // Delete confirmation
  const [deleteConfirm, setDeleteConfirm] = useState<{
    open: boolean;
    type: "task" | "column" | null;
    item: Task | ColumnType | null;
  }>({ open: false, type: null, item: null });

  const handleSelectBoard = (nextBoardId: string) => {
    selectBoard(nextBoardId);
  };

  const handleBoardSubmit = (data: CreateBoardRequest) => {
    if (boardDialogMode === "edit" && board) {
      updateBoard.mutate(
        { ...data, id: board.id },
        { onSuccess: () => setBoardDialogMode(null) },
      );
      return;
    }

    createBoard.mutate(data, {
      onSuccess: (createdBoard) => {
        setBoardDialogMode(null);
        handleSelectBoard(createdBoard.id);
      },
    });
  };

  const handleDeleteBoard = () => {
    if (!board || !projectId) return;
    const nextBoard = boards.find((candidate) => candidate.id !== board.id);
    deleteBoard.mutate(board.id, {
      onSuccess: () => {
        setBoardDeleteOpen(false);
        if (nextBoard) {
          handleSelectBoard(nextBoard.id);
        } else {
          clearSelection();
        }
      },
    });
  };

  const handleMoveTask = (
    taskId: string,
    sourceColumnId: string,
    destinationColumnId: string,
    sourceIndex: number,
    destinationIndex: number,
  ) => {
    moveTask.mutate({
      projectId: projectId || "",
      boardId: selectedBoardId || "",
      taskId,
      sourceColumnId,
      destinationColumnId,
      sourceIndex,
      destinationIndex,
    });
  };

  const handleMoveColumn = (
    columnId: string,
    sourceIndex: number,
    destinationIndex: number,
  ) => {
    moveColumn.mutate({
      columnId,
      projectId: projectId || "",
      boardId: selectedBoardId || "",
      sourceIndex,
      destinationIndex,
    });
  };

  const handleAddTask = (column: ColumnType) => {
    setTargetColumn(column);
    setSelectedTask(null);
    setTaskDialogOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setTargetColumn(board?.columns.find((c) => c.id === task.columnId) || null);
    setTaskDialogOpen(true);
  };

  const handleDeleteTask = (task: Task) => {
    setDeleteConfirm({ open: true, type: "task", item: task });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm.type === "task" && deleteConfirm.item) {
      deleteTask.mutate({
        columnId: (deleteConfirm.item as Task).columnId,
        taskId: (deleteConfirm.item as Task).id,
      });
    } else if (deleteConfirm.type === "column" && deleteConfirm.item) {
      deleteColumn.mutate((deleteConfirm.item as ColumnType).id);
    }
    setDeleteConfirm({ open: false, type: null, item: null });
  };

  const handleAddColumn = () => {
    setSelectedColumn(null);
    setColumnDialogOpen(true);
  };

  const handleEditColumn = (column: ColumnType) => {
    setSelectedColumn(column);
    setColumnDialogOpen(true);
  };

  const handleDeleteColumn = (column: ColumnType) => {
    setDeleteConfirm({ open: true, type: "column", item: column });
  };

  const handleTaskSubmit = (data: CreateTaskRequest) => {
    if (selectedTask) {
      updateTask.mutate({ id: selectedTask.id, ...data });
    } else {
      createTask.mutate(data);
    }
    setTaskDialogOpen(false);
    setSelectedTask(null);
    setTargetColumn(null);
  };

  const handleColumnSubmit = (data: CreateColumnRequest) => {
    if (selectedColumn) {
      updateColumn.mutate({ id: selectedColumn.id, ...data });
    } else {
      createColumn.mutate(data);
    }
    setColumnDialogOpen(false);
    setSelectedColumn(null);
  };

  const isWorkspaceLoading =
    boardsQuery.isLoading || Boolean(selectedBoardId && isLoading);

  if (!selectedBoardId) {
    return (
      <LoadingTransition
        loading={isWorkspaceLoading}
        fallback={<BoardWorkspaceSkeleton />}
        sx={{ height: "100%" }}
      >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
          gap: 2,
        }}
      >
        <Kanban size={56} />
        <Typography variant="h5" fontWeight={700}>No boards yet</Typography>
        <Typography color="text.secondary">
          Create the first board for this project to start planning work.
        </Typography>
        <Button
          variant="contained"
          startIcon={<Plus size={18} />}
          onClick={() => setBoardDialogMode("create")}
        >
          Create board
        </Button>
        <BoardDialog
          open={boardDialogMode === "create"}
          projectId={projectId || ""}
          loading={createBoard.isPending}
          onClose={() => setBoardDialogMode(null)}
          onSubmit={handleBoardSubmit}
        />
      </Box>
      </LoadingTransition>
    );
  }

  if (error || !board) {
    return (
      <LoadingTransition
        loading={isWorkspaceLoading}
        fallback={<BoardWorkspaceSkeleton />}
        sx={{ height: "100%" }}
      >
      <Box sx={{ display: "grid", placeItems: "center", minHeight: "70vh" }}>
        <Typography color="error">Failed to load board</Typography>
      </Box>
      </LoadingTransition>
    );
  }

  return (
    <LoadingTransition
      loading={isWorkspaceLoading}
      fallback={<BoardWorkspaceSkeleton />}
      sx={{ height: "100%", minHeight: 0 }}
    >
    <Box
      sx={{
        height: "100%",
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <BoardToolbar
        boards={boards}
        board={board}
        busy={
          createBoard.isPending ||
          updateBoard.isPending ||
          deleteBoard.isPending ||
          toggleFavorite.isPending
        }
        onSelect={handleSelectBoard}
        onCreate={() => setBoardDialogMode("create")}
        onEdit={() => setBoardDialogMode("edit")}
        onDelete={() => setBoardDeleteOpen(true)}
        onToggleFavorite={() => toggleFavorite.mutate(board.id)}
      />

      <BoardSprintFilterBar
        value={sprintFilter}
        sprints={sprintsQuery.data ?? []}
        visibleCount={visibleTaskCount}
        totalCount={totalTaskCount}
        onChange={setSprintFilter}
      />

      {/* Board Canvas */}
      <Box sx={{ flex: 1, overflow: "hidden" }}>
        <BoardCanvas
          board={filteredBoard ?? board}
          taskDragDisabled={sprintFilter !== "all"}
          onMoveTask={handleMoveTask}
          onMoveColumn={handleMoveColumn}
          onAddColumn={handleAddColumn}
          onEditColumn={handleEditColumn}
          onDeleteColumn={handleDeleteColumn}
          onAddTask={handleAddTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
        />
      </Box>

      {/* Task Dialog */}
      <TaskDialog
        open={taskDialogOpen}
        onClose={() => {
          setTaskDialogOpen(false);
          setSelectedTask(null);
          setTargetColumn(null);
        }}
        onSubmit={handleTaskSubmit}
        task={selectedTask}
        columnId={targetColumn?.id || ""}
        boardId={selectedBoardId || ""}
        projectId={projectId || ""}
        status={targetColumn?.status || "todo"}
        reporterId={user?.id || ""}
        loading={createTask.isPending || updateTask.isPending}
        sprints={sprintsQuery.data ?? []}
      />

      {/* Column Dialog */}
      <ColumnDialog
        open={columnDialogOpen}
        onClose={() => {
          setColumnDialogOpen(false);
          setSelectedColumn(null);
        }}
        onSubmit={handleColumnSubmit}
        column={selectedColumn}
        boardId={selectedBoardId || ""}
        projectId={projectId || ""}
        loading={createColumn.isPending || updateColumn.isPending}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteConfirm.open}
        title={deleteConfirm.type === "task" ? "Delete Task" : "Delete Column"}
        message={
          deleteConfirm.type === "task"
            ? `Are you sure you want to delete "${(deleteConfirm.item as Task)?.title}"? This action cannot be undone.`
            : `Are you sure you want to delete "${(deleteConfirm.item as ColumnType)?.title}" and all its tasks? This action cannot be undone.`
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="error"
        onConfirm={handleConfirmDelete}
        onClose={() =>
          setDeleteConfirm({ open: false, type: null, item: null })
        }
        loading={deleteTask.isPending || deleteColumn.isPending}
      />

      <BoardDialog
        open={boardDialogMode !== null}
        projectId={projectId || ""}
        board={boardDialogMode === "edit" ? board : null}
        loading={createBoard.isPending || updateBoard.isPending}
        onClose={() => setBoardDialogMode(null)}
        onSubmit={handleBoardSubmit}
      />

      <ConfirmDialog
        open={boardDeleteOpen}
        title="Delete board"
        message={`Are you sure you want to delete "${board.title}"? This action cannot be undone.`}
        confirmText="Delete board"
        cancelText="Cancel"
        confirmColor="error"
        loading={deleteBoard.isPending}
        onClose={() => setBoardDeleteOpen(false)}
        onConfirm={handleDeleteBoard}
      />
    </Box>
    </LoadingTransition>
  );
};
