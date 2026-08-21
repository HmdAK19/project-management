import { useState } from "react";

import type { Column } from "@features/columns";
import {
  useCreateTask,
  useDeleteTask,
  useUpdateTask,
  type CreateTaskRequest,
  type Task,
} from "@features/tasks";

import type { Board, BoardTaskController } from "../types";

type TaskEditorState =
  | { mode: "closed" }
  | { mode: "create"; column: Column }
  | { mode: "edit"; column: Column; task: Task };

interface UseBoardTaskControllerOptions {
  projectId: string;
  boardId: string;
  board?: Board;
}

export const useBoardTaskController = ({
  projectId,
  boardId,
  board,
}: UseBoardTaskControllerOptions): BoardTaskController => {
  const createTask = useCreateTask(projectId, boardId);
  const updateTask = useUpdateTask(projectId, boardId);
  const deleteTask = useDeleteTask(projectId, boardId);
  const [editor, setEditor] = useState<TaskEditorState>({ mode: "closed" });
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);

  const openCreate = (column: Column) => setEditor({ mode: "create", column });
  const openEdit = (task: Task) => {
    const column = board?.columns.find((item) => item.id === task.columnId);
    if (column) setEditor({ mode: "edit", column, task });
  };
  const closeEditor = () => setEditor({ mode: "closed" });
  const submit = (data: CreateTaskRequest) => {
    if (editor.mode === "edit") {
      updateTask.mutate({ id: editor.task.id, ...data });
    } else if (editor.mode === "create") {
      createTask.mutate(data);
    }
    closeEditor();
  };
  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteTask.mutate({
      columnId: deleteTarget.columnId,
      taskId: deleteTarget.id,
    });
    setDeleteTarget(null);
  };

  return {
    editor: {
      open: editor.mode !== "closed",
      task: editor.mode === "edit" ? editor.task : null,
      column: editor.mode === "closed" ? null : editor.column,
      loading: createTask.isPending || updateTask.isPending,
      close: closeEditor,
      submit,
    },
    deletion: {
      target: deleteTarget,
      loading: deleteTask.isPending,
      request: setDeleteTarget,
      close: () => setDeleteTarget(null),
      confirm: confirmDelete,
    },
    openCreate,
    openEdit,
  };
};
