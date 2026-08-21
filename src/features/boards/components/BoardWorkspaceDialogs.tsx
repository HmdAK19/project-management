import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { ColumnDialog } from "@features/columns";
import type { Sprint } from "@features/sprints";
import { TaskDialog } from "@features/tasks";
import { ConfirmDialog } from "@shared/components";

import type {
  Board,
  BoardColumnController,
  BoardDialogController,
  BoardTaskController,
} from "../types";
import { BoardDialog } from "./BoardDialog";

interface BoardWorkspaceDialogsProps {
  projectId: string;
  boardId: string;
  reporterId: string;
  board?: Board;
  sprints: Sprint[];
  boardController: BoardDialogController;
  columnController: BoardColumnController;
  taskController: BoardTaskController;
}

export const BoardWorkspaceDialogs = ({
  projectId,
  boardId,
  reporterId,
  board,
  sprints,
  boardController,
  columnController,
  taskController,
}: BoardWorkspaceDialogsProps) => {
  const { t } = useTranslation(NAMESPACES.board);
  const taskEditor = taskController.editor;
  const taskDeletion = taskController.deletion;
  const columnEditor = columnController.editor;
  const columnDeletion = columnController.deletion;

  return (
    <>
      <TaskDialog
        open={taskEditor.open}
        onClose={taskEditor.close}
        onSubmit={taskEditor.submit}
        task={taskEditor.task}
        columnId={taskEditor.column?.id ?? ""}
        boardId={boardId}
        projectId={projectId}
        status={taskEditor.column?.status ?? "todo"}
        reporterId={reporterId}
        loading={taskEditor.loading}
        sprints={sprints}
      />
      <ColumnDialog
        open={columnEditor.open}
        onClose={columnEditor.close}
        onSubmit={columnEditor.submit}
        column={columnEditor.column}
        boardId={boardId}
        projectId={projectId}
        loading={columnEditor.loading}
      />
      <ConfirmDialog
        open={Boolean(taskDeletion.target)}
        title={t("workspace.deleteTaskTitle")}
        message={t("workspace.deleteTaskMessage", {
          title: taskDeletion.target?.title ?? "",
        })}
        confirmText={t("workspace.delete")}
        cancelText={t("workspace.cancel")}
        confirmColor="error"
        onConfirm={taskDeletion.confirm}
        onClose={taskDeletion.close}
        loading={taskDeletion.loading}
      />
      <ConfirmDialog
        open={Boolean(columnDeletion.target)}
        title={t("workspace.deleteColumnTitle")}
        message={t("workspace.deleteColumnMessage", {
          title: columnDeletion.target?.title ?? "",
        })}
        confirmText={t("workspace.delete")}
        cancelText={t("workspace.cancel")}
        confirmColor="error"
        onConfirm={columnDeletion.confirm}
        onClose={columnDeletion.close}
        loading={columnDeletion.loading}
      />
      <BoardDialog
        open={boardController.editor.mode !== null}
        projectId={projectId}
        board={boardController.editor.mode === "edit" ? board : null}
        loading={boardController.editor.loading}
        onClose={boardController.editor.close}
        onSubmit={boardController.editor.submit}
      />
      <ConfirmDialog
        open={boardController.deletion.open}
        title={t("workspace.deleteBoardTitle")}
        message={t("workspace.deleteBoardMessage", {
          title: board?.title ?? "",
        })}
        confirmText={t("workspace.deleteBoard")}
        cancelText={t("workspace.cancel")}
        confirmColor="error"
        loading={boardController.deletion.loading}
        onClose={boardController.deletion.close}
        onConfirm={boardController.deletion.confirm}
      />
    </>
  );
};
