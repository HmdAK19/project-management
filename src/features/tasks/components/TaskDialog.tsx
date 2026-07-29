import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Typography,
} from "@mui/material";
import { X } from "lucide-react";
import { useState, useEffect } from "react";
import type { Task, CreateTaskRequest } from "@features/tasks/types";
import type { Sprint } from "@features/sprints";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { componentStyles } from "./TaskDialog.styles";
import { TaskDetailsFields } from "./TaskDetailsFields";
import { TaskLabelsField } from "./TaskLabelsField";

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
          <TaskDetailsFields
            formData={formData}
            projectId={projectId}
            sprints={sprints}
            onChange={setFormData}
          />
          <TaskLabelsField
            labels={formData.labels ?? []}
            value={labelInput}
            onChange={setLabelInput}
            onAdd={handleAddLabel}
            onRemove={handleRemoveLabel}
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
          disabled={!formData.title?.trim() || loading}
          loading={loading}
        >
          {isEditMode ? t("dialog.save") : t("dialog.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
