import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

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
  useTheme,
  alpha,
} from "@mui/material";
import { X } from "lucide-react";

import type {
  Column as ColumnType,
  CreateColumnRequest,
} from "@features/columns/types";

interface ColumnDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateColumnRequest) => void;
  column?: ColumnType | null;
  boardId: string;
  projectId: string;
  loading?: boolean;
}

const COLUMN_COLORS = [
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Yellow", value: "#eab308" },
  { name: "Lime", value: "#84cc16" },
  { name: "Green", value: "#22c55e" },
  { name: "Emerald", value: "#10b981" },
  { name: "Teal", value: "#14b8a6" },
  { name: "Cyan", value: "#06b6d4" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Indigo", value: "#6366f1" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Fuchsia", value: "#d946ef" },
  { name: "Pink", value: "#ec4899" },
];

export const ColumnDialog = ({
  open,
  onClose,
  onSubmit,
  column,
  boardId,
  projectId,
  loading = false,
}: ColumnDialogProps) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.column);
  const [title, setTitle] = useState("");
  const [color, setColor] = useState(COLUMN_COLORS[7].value); // Default teal

  const isEditMode = !!column;

  useEffect(() => {
    if (column) {
      setTitle(column.title);
      setColor(column.color || COLUMN_COLORS[7].value);
    } else {
      setTitle("");
      setColor(COLUMN_COLORS[7].value);
    }
  }, [column, open]);

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      boardId,
      projectId,
      color,
    });

    if (!isEditMode) {
      setTitle("");
      setColor(COLUMN_COLORS[7].value);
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
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: 1,
          borderColor: "divider",
          pb: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {isEditMode ? t("dialog.edit") : t("dialog.create")}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <X size={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ py: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {/* Title */}
          <TextField
            label={t("dialog.title")}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            required
            autoFocus
            placeholder={t("dialog.placeholder")}
          />

          {/* Color Picker */}
          <Box>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", mb: 1.5, display: "block" }}
            >
              Column Color
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(8, 1fr)",
                gap: 1,
              }}
            >
              {COLUMN_COLORS.map((c) => (
                <Box
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  sx={{
                    width: "100%",
                    aspectRatio: "1",
                    borderRadius: 1,
                    bgcolor: c.value,
                    cursor: "pointer",
                    transition: "transform 0.2s",
                    transform: color === c.value ? "scale(1.15)" : "scale(1)",
                    boxShadow:
                      color === c.value
                        ? `0 0 0 2px ${theme.palette.background.paper}, 0 0 0 4px ${c.value}`
                        : "none",
                    "&:hover": {
                      transform: "scale(1.1)",
                    },
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Preview */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.background.default, 0.6),
              border: 1,
              borderColor: "divider",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: color,
              }}
            />
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {title || t("dialog.preview")}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!title.trim() || loading}
          loading={loading}
        >
          {isEditMode ? t("dialog.save") : t("dialog.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
