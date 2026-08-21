import { useMemo, useState } from "react";

import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useAuth } from "@features/auth";
import { ColumnDialog } from "@features/columns";
import {
  useCreateColumn,
  useUpdateColumn,
  useDeleteColumn,
  useMoveColumn,
} from "@features/columns";
import type {
  Column as ColumnType,
  CreateColumnRequest,
} from "@features/columns";
import { useProjectAuthorization } from "@features/members";
import { useSprints } from "@features/sprints";
import { TaskDialog } from "@features/tasks";
import {
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
  useMoveTask,
} from "@features/tasks";
import type { Task, CreateTaskRequest } from "@features/tasks";
import { ConfirmDialog, ErrorView } from "@shared/components";

import {
  BoardDialog,
  BoardWorkspaceEmptyState,
  BoardWorkspaceSkeleton,
  BoardWorkspaceView,
} from "../components";
import { filterBoardBySprint } from "../domain";
import {
  useBoard,
  useCreateBoard,
  useDeleteBoard,
  useToggleBoardFavorite,
  useUpdateBoard,
} from "../hooks";
import { useBoardSelection } from "../hooks";
import type { CreateBoardRequest } from "../types";
import type { BoardSprintFilter } from "../types";

export const BoardWorkspacePage = () => {
  const { t } = useTranslation(NAMESPACES.board);
  const { user } = useAuth();
  const { projectId, boardId } = useParams<{
    projectId: string;
    boardId: string;
  }>();
  const authorization = useProjectAuthorization(projectId || "");
  const canManageTasks = authorization.can("task.manage");
  const canManageBoard = authorization.can("board.manage");
  const { boards, boardsQuery, selectedBoardId, selectBoard, clearSelection } =
    useBoardSelection(projectId || "", boardId);

  const {
    data: board,
    isLoading,
    error: boardError,
    refetch: refetchBoard,
  } = useBoard(selectedBoardId || "");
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
  const toggleFavorite = useToggleBoardFavorite(projectId || "");
  const sprintsQuery = useSprints(projectId || "");
  const [sprintFilter, setSprintFilter] = useState<BoardSprintFilter>("all");

  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [columnDialogOpen, setColumnDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedColumn, setSelectedColumn] = useState<ColumnType | null>(null);
  const [targetColumn, setTargetColumn] = useState<ColumnType | null>(null);
  const [boardDialogMode, setBoardDialogMode] = useState<
    "create" | "edit" | null
  >(null);
  const [boardDeleteOpen, setBoardDeleteOpen] = useState(false);

  const activeSprint = sprintsQuery.data?.find(
    (sprint) => sprint.status === "active",
  );
  const filteredBoard = useMemo(
    () =>
      board
        ? filterBoardBySprint(board, sprintFilter, activeSprint?.id)
        : undefined,
    [activeSprint?.id, board, sprintFilter],
  );
  const totalTaskCount =
    board?.columns.reduce((total, column) => total + column.tasks.length, 0) ??
    0;
  const visibleTaskCount =
    filteredBoard?.columns.reduce(
      (total, column) => total + column.tasks.length,
      0,
    ) ?? 0;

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

  if (boardsQuery.isLoading || (selectedBoardId && isLoading)) {
    return <BoardWorkspaceSkeleton />;
  }

  const loadError = boardsQuery.error ?? boardError;
  if (loadError) {
    const retryLoad = () => {
      void boardsQuery.refetch();
      if (selectedBoardId) void refetchBoard();
    };

    return (
      <ErrorView
        error={loadError}
        title={t("workspace.loadError")}
        action={<Button onClick={retryLoad}>{t("workspace.retry")}</Button>}
      />
    );
  }

  if (!selectedBoardId) {
    return (
      <>
        <BoardWorkspaceEmptyState
          canManage={canManageBoard}
          onCreate={() => setBoardDialogMode("create")}
        />
        {canManageBoard && (
          <BoardDialog
            open={boardDialogMode === "create"}
            projectId={projectId || ""}
            loading={createBoard.isPending}
            onClose={() => setBoardDialogMode(null)}
            onSubmit={handleBoardSubmit}
          />
        )}
      </>
    );
  }

  if (!board) {
    return (
      <ErrorView
        title={t("workspace.loadError")}
        action={
          <Button onClick={() => void refetchBoard()}>
            {t("workspace.retry")}
          </Button>
        }
      />
    );
  }

  return (
    <>
      <BoardWorkspaceView
        board={board}
        boards={boards}
        busy={
          createBoard.isPending ||
          updateBoard.isPending ||
          deleteBoard.isPending ||
          toggleFavorite.isPending
        }
        canManageBoard={canManageBoard}
        canManageTasks={canManageTasks}
        filteredBoard={filteredBoard ?? board}
        filter={sprintFilter}
        sprints={sprintsQuery.data ?? []}
        totalTaskCount={totalTaskCount}
        visibleTaskCount={visibleTaskCount}
        onAddColumn={handleAddColumn}
        onAddTask={handleAddTask}
        onCreateBoard={() => setBoardDialogMode("create")}
        onDeleteBoard={() => setBoardDeleteOpen(true)}
        onDeleteColumn={handleDeleteColumn}
        onDeleteTask={handleDeleteTask}
        onEditBoard={() => setBoardDialogMode("edit")}
        onEditColumn={handleEditColumn}
        onEditTask={handleEditTask}
        onFilterChange={setSprintFilter}
        onMoveColumn={handleMoveColumn}
        onMoveTask={handleMoveTask}
        onSelectBoard={handleSelectBoard}
        onToggleFavorite={() => toggleFavorite.mutate(board.id)}
      />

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

      <ConfirmDialog
        open={deleteConfirm.open}
        title={
          deleteConfirm.type === "task"
            ? t("workspace.deleteTaskTitle")
            : t("workspace.deleteColumnTitle")
        }
        message={
          deleteConfirm.type === "task"
            ? t("workspace.deleteTaskMessage", {
                title: (deleteConfirm.item as Task)?.title,
              })
            : t("workspace.deleteColumnMessage", {
                title: (deleteConfirm.item as ColumnType)?.title,
              })
        }
        confirmText={t("workspace.delete")}
        cancelText={t("workspace.cancel")}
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
        title={t("workspace.deleteBoardTitle")}
        message={t("workspace.deleteBoardMessage", { title: board.title })}
        confirmText={t("workspace.deleteBoard")}
        cancelText={t("workspace.cancel")}
        confirmColor="error"
        loading={deleteBoard.isPending}
        onClose={() => setBoardDeleteOpen(false)}
        onConfirm={handleDeleteBoard}
      />
    </>
  );
};
