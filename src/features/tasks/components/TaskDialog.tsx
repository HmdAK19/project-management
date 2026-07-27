import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";
import { X, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import type {
  Task,
  TaskPriority,
  CreateTaskRequest,
} from "@features/tasks/types";
import type { Sprint } from "@features/sprints/types";
import { MemberSelect } from "@features/members/components";
import { PersianDatePicker } from "@shared/components";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

interface TaskDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTaskRequest) => void;
  task?: Task | null;
  columnId: string;
  boardId: string;
  projectId: string;
  status: Task["status"];
  reporterId: string;
  loading?: boolean;
  sprints?: Sprint[];
}

const initialFormData: Partial<CreateTaskRequest> = {
  title: "",
  description: "",
  priority: "medium",
  labels: [],
};

export const TaskDialog = ({
  open,
  onClose,
  onSubmit,
  task,
  columnId,
  boardId,
  projectId,
  status,
  reporterId,
  loading = false,
  sprints = [],
}: TaskDialogProps) => {
  const { t } = useTranslation(NAMESPACES.tasks);
  const theme = useTheme();
  const [formData, setFormData] = useState(initialFormData);
  const [labelInput, setLabelInput] = useState("");

  const isEditMode = !!task;

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || "",
        priority: task.priority,
        labels: task.labels || [],
        sprintId: task.sprintId,
        assigneeId: task.assigneeId,
        dueDate: task.dueDate?.slice(0, 10),
      });
    } else {
      setFormData(initialFormData);
    }
  }, [task, open]);

  const handleSubmit = () => {
    if (!formData.title?.trim()) return;

    onSubmit({
      ...formData,
      title: formData.title!,
      columnId,
      boardId,
      projectId,
      status,
      reporterId,
    } as CreateTaskRequest);

    if (!isEditMode) {
      setFormData(initialFormData);
    }
  };

  const handleAddLabel = () => {
    if (labelInput.trim() && !formData.labels?.includes(labelInput.trim())) {
      setFormData({
        ...formData,
        labels: [...(formData.labels || []), labelInput.trim()],
      });
      setLabelInput("");
    }
  };

  const handleRemoveLabel = (label: string) => {
    setFormData({
      ...formData,
      labels: formData.labels?.filter((l) => l !== label),
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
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
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            fullWidth
            required
            autoFocus
            placeholder={t("dialog.titlePlaceholder")}
          />

          {/* Description */}
          <TextField
            label={t("dialog.description")}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            fullWidth
            multiline
            rows={4}
            placeholder={t("dialog.descriptionPlaceholder")}
          />

          {/* Priority */}
          <MemberSelect projectId={projectId} value={formData.assigneeId} onChange={(assigneeId) => setFormData({ ...formData, assigneeId })} />
          <FormControl fullWidth>
            <InputLabel>{t("dialog.priority")}</InputLabel>
            <Select
              value={formData.priority}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  priority: e.target.value as TaskPriority,
                })
              }
              label={t("dialog.priority")}
            >
              <MenuItem value="low">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "success.main",
                    }}
                  />
                  {t("priority.low")}
                </Box>
              </MenuItem>
              <MenuItem value="medium">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "info.main",
                    }}
                  />
                  {t("priority.medium")}
                </Box>
              </MenuItem>
              <MenuItem value="high">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "warning.main",
                    }}
                  />
                  {t("priority.high")}
                </Box>
              </MenuItem>
              <MenuItem value="urgent">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "error.main",
                    }}
                  />
                  {t("priority.urgent")}
                </Box>
              </MenuItem>
            </Select>
          </FormControl>

          <PersianDatePicker
            label={t("dialog.dueDate")}
            value={formData.dueDate}
            onChange={(dueDate) =>
              setFormData({ ...formData, dueDate: dueDate || undefined })
            }
          />

          <FormControl fullWidth>
            <InputLabel>{t("dialog.planning")}</InputLabel>
            <Select
              value={formData.sprintId ?? ""}
              onChange={(event) => setFormData({ ...formData, sprintId: event.target.value || undefined })}
              label={t("dialog.planning")}
            >
              <MenuItem value="">{t("dialog.noSprint")}</MenuItem>
              {sprints.filter((sprint) => sprint.status !== "completed").map((sprint) => (
                <MenuItem key={sprint.id} value={sprint.id}>
                  {sprint.name} ? {t(`status.${sprint.status}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Labels */}
          <Box>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", mb: 1, display: "block" }}
            >
              {t("dialog.labels")}
            </Typography>
            <Box sx={{ display: "flex", gap: 1, mb: 1.5 }}>
              <TextField
                size="small"
                value={labelInput}
                onChange={(e) => setLabelInput(e.target.value)}
                placeholder={t("dialog.addLabel")}
                onKeyPress={(e) => e.key === "Enter" && handleAddLabel()}
                sx={{ flex: 1 }}
              />
              <IconButton
                onClick={handleAddLabel}
                disabled={!labelInput.trim()}
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  "&:hover": {
                    bgcolor: alpha(theme.palette.primary.main, 0.2),
                  },
                }}
              >
                <Plus size={20} />
              </IconButton>
            </Box>
            {formData.labels && formData.labels.length > 0 && (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {formData.labels.map((label) => (
                  <Chip
                    key={label}
                    label={label}
                    size="small"
                    onDelete={() => handleRemoveLabel(label)}
                    sx={{
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" disabled={loading}>
          {t("dialog.cancel")}
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!formData.title?.trim() || loading}
          loading={loading}
        >
          {isEditMode ? t("dialog.save") : t("dialog.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
