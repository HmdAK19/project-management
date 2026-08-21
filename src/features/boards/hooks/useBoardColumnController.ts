import { useState } from "react";

import {
  useCreateColumn,
  useDeleteColumn,
  useUpdateColumn,
  type Column,
  type CreateColumnRequest,
} from "@features/columns";

import type { BoardColumnController } from "../types";

type ColumnEditorState =
  { mode: "closed" } | { mode: "create" } | { mode: "edit"; column: Column };

interface UseBoardColumnControllerOptions {
  projectId: string;
  boardId: string;
}

export const useBoardColumnController = ({
  projectId,
  boardId,
}: UseBoardColumnControllerOptions): BoardColumnController => {
  const createColumn = useCreateColumn(projectId, boardId);
  const updateColumn = useUpdateColumn(projectId, boardId);
  const deleteColumn = useDeleteColumn(projectId, boardId);
  const [editor, setEditor] = useState<ColumnEditorState>({ mode: "closed" });
  const [deleteTarget, setDeleteTarget] = useState<Column | null>(null);

  const closeEditor = () => setEditor({ mode: "closed" });
  const submit = (data: CreateColumnRequest) => {
    if (editor.mode === "edit") {
      updateColumn.mutate({ id: editor.column.id, ...data });
    } else {
      createColumn.mutate(data);
    }
    closeEditor();
  };
  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteColumn.mutate(deleteTarget.id);
    setDeleteTarget(null);
  };

  return {
    editor: {
      open: editor.mode !== "closed",
      column: editor.mode === "edit" ? editor.column : null,
      loading: createColumn.isPending || updateColumn.isPending,
      openCreate: () => setEditor({ mode: "create" }),
      openEdit: (column) => setEditor({ mode: "edit", column }),
      close: closeEditor,
      submit,
    },
    deletion: {
      target: deleteTarget,
      loading: deleteColumn.isPending,
      request: setDeleteTarget,
      close: () => setDeleteTarget(null),
      confirm: confirmDelete,
    },
  };
};
