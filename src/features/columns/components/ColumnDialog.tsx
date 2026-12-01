import { useState, useEffect } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  IconButton,
  Typography,
} from "@mui/material";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import type { Column as ColumnType, CreateColumnRequest } from "../types";
import { componentStyles } from "./ColumnDialog.styles";

interface ColumnDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateColumnRequest) => void;
  column?: ColumnType | null;
  boardId: string;
  projectId: string;
  loading?: boolean;
}

export const ColumnDialog = ({
  open,
  onClose,
  onSubmit,
  column,
  boardId,
  projectId,
  loading = false,
}: ColumnDialogProps) => {
  const { t } = useTranslation(NAMESPACES.column);
  const [title, setTitle] = useState("");

  const isEditMode = !!column;

  useEffect(() => {
    if (column) {
      setTitle(column.title);
    } else {
      setTitle("");
    }
  }, [column, open]);

  const handleSubmit = () => {
    if (!title.trim() || title.trim().length > 120) return;

    onSubmit({
      title: title.trim(),
      boardId,
      projectId,
    });

    if (!isEditMode) {
      setTitle("");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={componentStyles.root}>
        <Typography variant="h6" sx={componentStyles.edit}>
          {isEditMode ? t("dialog.edit") : t("dialog.create")}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <X size={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={componentStyles.dialogContent}>
        <Box sx={componentStyles.titleContainer}>
          {/* Title */}
          <TextField
            label={t("dialog.title")}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            required
            slotProps={{ htmlInput: { maxLength: 120 } }}
            autoFocus
            placeholder={t("dialog.placeholder")}
          />

        </Box>
      </DialogContent>

      <DialogActions sx={componentStyles.dialogActions}>
        <Button onClick={onClose} variant="outlined" disabled={loading}>
          {t("dialog.cancel")}
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!title.trim() || title.trim().length > 120 || loading}
          loading={loading}
        >
          {isEditMode ? t("dialog.save") : t("dialog.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
