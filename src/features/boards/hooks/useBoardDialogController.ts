import { useState } from "react";

import type {
  BoardDialogController,
  CreateBoardRequest,
  UseBoardDialogControllerOptions,
} from "../types";
import { useCreateBoard } from "./useCreateBoard";
import { useDeleteBoard } from "./useDeleteBoard";
import { useToggleBoardFavorite } from "./useToggleBoardFavorite";
import { useUpdateBoard } from "./useUpdateBoard";

type BoardEditorMode = "create" | "edit" | null;

export const useBoardDialogController = ({
  projectId,
  board,
  boards,
  onSelect,
  onClearSelection,
}: UseBoardDialogControllerOptions): BoardDialogController => {
  const createBoard = useCreateBoard(projectId);
  const updateBoard = useUpdateBoard(projectId);
  const deleteBoard = useDeleteBoard(projectId);
  const toggleFavorite = useToggleBoardFavorite(projectId);
  const [editorMode, setEditorMode] = useState<BoardEditorMode>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const submit = (data: CreateBoardRequest) => {
    if (editorMode === "edit" && board) {
      updateBoard.mutate(
        { ...data, id: board.id },
        { onSuccess: () => setEditorMode(null) },
      );
      return;
    }

    createBoard.mutate(data, {
      onSuccess: (createdBoard) => {
        setEditorMode(null);
        onSelect(createdBoard.id);
      },
    });
  };

  const confirmDelete = () => {
    if (!board) return;
    const nextBoard = boards.find((candidate) => candidate.id !== board.id);
    deleteBoard.mutate(board.id, {
      onSuccess: () => {
        setDeleteOpen(false);
        if (nextBoard) onSelect(nextBoard.id);
        else onClearSelection();
      },
    });
  };

  return {
    editor: {
      mode: editorMode,
      openCreate: () => setEditorMode("create"),
      openEdit: () => setEditorMode("edit"),
      close: () => setEditorMode(null),
      submit,
      loading: createBoard.isPending || updateBoard.isPending,
    },
    deletion: {
      open: deleteOpen,
      request: () => setDeleteOpen(true),
      close: () => setDeleteOpen(false),
      confirm: confirmDelete,
      loading: deleteBoard.isPending,
    },
    toggleFavorite: () => {
      if (board) toggleFavorite.mutate(board.id);
    },
    busy:
      createBoard.isPending ||
      updateBoard.isPending ||
      deleteBoard.isPending ||
      toggleFavorite.isPending,
  };
};
