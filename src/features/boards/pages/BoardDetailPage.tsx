import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  IconButton,
  useTheme,
  alpha,
  Tooltip,
  Breadcrumbs,
  Link,
} from "@mui/material";
import {
  ArrowLeft,
  Star,
  ShareNetwork,
  DotsThree,
  Gear,
} from "@phosphor-icons/react";
import { BoardCanvas } from "@features/boards/components/BoardCanvas";
import { TaskDialog } from "@features/boards/components/TaskDialog";
import { ColumnDialog } from "@features/boards/components/ColumnDialog";
import { ConfirmDialog } from "@shared/components/feedback/ConfirmDialog";
import { useBoard } from "@features/boards/hooks/useBoard";
import { useCreateTask, useUpdateTask, useDeleteTask, useMoveTask } from "@features/boards/hooks/useTask";
import { useCreateColumn, useUpdateColumn, useDeleteColumn } from "@features/boards/hooks/useColumn";
import { useToggleFavorite } from "@features/boards/hooks/useBoard";
import type { Task, Column as ColumnType, CreateTaskRequest, CreateColumnRequest } from "@features/boards/types";

export const BoardDetailPage = () => {
  const theme = useTheme();
  const { projectId, boardId } = useParams<{ projectId: string; boardId: string }>();
  const navigate = useNavigate();

  const { data: board, isLoading, error } = useBoard(boardId || "");
  const createTask = useCreateTask(projectId || "", boardId || "");
  const updateTask = useUpdateTask(projectId || "", boardId || "");
  const deleteTask = useDeleteTask(projectId || "", boardId || "");
  const moveTask = useMoveTask(projectId || "", boardId || "");
  const createColumn = useCreateColumn(projectId || "", boardId || "");
  const updateColumn = useUpdateColumn(projectId || "", boardId || "");
  const deleteColumn = useDeleteColumn(projectId || "", boardId || "");
  const toggleFavorite = useToggleFavorite(projectId || "");

  // Dialog states
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [columnDialogOpen, setColumnDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedColumn, setSelectedColumn] = useState<ColumnType | null>(null);
  const [targetColumn, setTargetColumn] = useState<ColumnType | null>(null);

  // Delete confirmation
  const [deleteConfirm, setDeleteConfirm] = useState<{
    open: boolean;
    type: "task" | "column" | null;
    item: Task | ColumnType | null;
  }>({ open: false, type: null, item: null });

  const handleMoveTask = (
    taskId: string,
    sourceColumnId: string,
    destinationColumnId: string,
    sourceIndex: number,
    destinationIndex: number
  ) => {
    moveTask.mutate({
      taskId,
      sourceColumnId,
      destinationColumnId,
      order: destinationIndex,
    });
  };

  const handleMoveColumn = (
    columnId: string,
    sourceIndex: number,
    destinationIndex: number
  ) => {
    // TODO: Implement column reordering API call
    console.log("Move column", columnId, sourceIndex, destinationIndex);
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

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Typography>Loading board...</Typography>
      </Box>
    );
  }

  if (error || !board) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          gap: 2,
        }}
      >
        <Typography color="error">Failed to load board</Typography>
        <IconButton onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </IconButton>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 3,
          py: 2,
          borderBottom: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Tooltip title="Back to boards">
              <IconButton onClick={() => navigate(`/projects/${projectId}`)}>
                <ArrowLeft size={20} />
              </IconButton>
            </Tooltip>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {board.title}
              </Typography>
              {board.description && (
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {board.description}
                </Typography>
              )}
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Tooltip title={board.isFavorite ? "Remove from favorites" : "Add to favorites"}>
              <IconButton
                onClick={() => toggleFavorite.mutate(board.id)}
                sx={{
                  color: board.isFavorite ? "warning.main" : "text.secondary",
                }}
              >
                <Star
                  size={20}
                  weight={board.isFavorite ? "fill" : "regular"}
                />
              </IconButton>
            </Tooltip>
            <Tooltip title="Share">
              <IconButton>
                <ShareNetwork size={20} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Settings">
              <IconButton>
                <Gear size={20} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Breadcrumbs */}
        <Breadcrumbs
          separator="/"
          sx={{
            "& .MuiBreadcrumbs-separator": {
              mx: 1,
            },
          }}
        >
          <Link
            component="button"
            underline="hover"
            color="inherit"
            onClick={() => navigate(`/projects/${projectId}`)}
            sx={{ cursor: "pointer" }}
          >
            Project
          </Link>
          <Typography color="text.primary">{board.title}</Typography>
        </Breadcrumbs>
      </Box>

      {/* Board Canvas */}
      <Box sx={{ flex: 1, overflow: "hidden" }}>
        <BoardCanvas
          board={board}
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
        boardId={boardId || ""}
        projectId={projectId || ""}
        loading={createTask.isPending || updateTask.isPending}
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
        boardId={boardId || ""}
        projectId={projectId || ""}
        loading={createColumn.isPending || updateColumn.isPending}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteConfirm.open}
        title={
          deleteConfirm.type === "task"
            ? "Delete Task"
            : "Delete Column"
        }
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
    </Box>
  );
};
