import { useEffect, useState } from "react";

import { Box, Button, DialogActions, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { BaseDialog } from "@shared/components";

import type { Board, CreateBoardRequest } from "../types";
import { componentStyles } from "./BoardDialog.styles";

interface BoardDialogProps {
  open: boolean;
  projectId: string;
  board?: Board | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (data: CreateBoardRequest) => void;
}

export const BoardDialog = ({
  open,
  projectId,
  board,
  loading = false,
  onClose,
  onSubmit,
}: BoardDialogProps) => {
  const { t } = useTranslation(NAMESPACES.board);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setTitle(board?.title ?? "");
    setDescription(board?.description ?? "");
  }, [board, open]);

  const submit = () => {
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      projectId,
      type: board?.type ?? "kanban",
    });
  };

  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={board ? t("board.edit") : t("board.create")}
      maxWidth="sm"
    >
      <Box>
        <TextField
          autoFocus
          fullWidth
          required
          label={t("dialog.name")}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          sx={componentStyles.root}
        />
        <TextField
          fullWidth
          multiline
          minRows={3}
          label={t("dialog.description")}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </Box>
      <DialogActions sx={componentStyles.dialogActions}>
        <Button variant="outlined" onClick={onClose} disabled={loading}>
          {t("dialog.cancel")}
        </Button>
        <Button
          variant="contained"
          onClick={submit}
          disabled={!title.trim() || loading}
          loading={loading}
        >
          {board ? t("dialog.save") : t("board.create")}
        </Button>
      </DialogActions>
    </BaseDialog>
  );
};
