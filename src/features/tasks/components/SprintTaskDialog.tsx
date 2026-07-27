import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import {
  Box,
  Button,
  DialogActions,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { BaseDialog, PersianDatePicker } from "@shared/components";
import type {
  SprintTask,
  SprintTaskPayload,
  TaskPriority,
  TaskStatus,
} from "@features/tasks/types";
import { MemberSelect } from "@features/members/components";

interface Props {
  open: boolean;
  projectId: string;
  sprintId: string;
  reporterId: string;
  context?: "sprint" | "backlog";
  task?: SprintTask | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (payload: SprintTaskPayload) => void;
}
export const SprintTaskDialog = ({
  open,
  projectId,
  sprintId,
  reporterId,
  context = "sprint",
  task,
  loading,
  onClose,
  onSubmit,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.tasks);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [dueDate, setDueDate] = useState("");
  const [assigneeId, setAssigneeId] = useState<string | undefined>();
  useEffect(() => {
    setTitle(task?.title ?? "");
    setDescription(task?.description ?? "");
    setPriority(task?.priority ?? "medium");
    setStatus(task?.status ?? "todo");
    setDueDate(task?.dueDate?.slice(0, 10) ?? "");
    setAssigneeId(task?.assigneeId);
  }, [open, task]);
  const submit = () => {
    if (title.trim() && reporterId)
      onSubmit({
        projectId,
        sprintId,
        reporterId,
        title: title.trim(),
        description: description.trim(),
        priority,
        status,
        dueDate: dueDate || undefined,
        assigneeId,
      });
  };
  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={
        task
          ? t("dialog.edit")
          : context === "backlog"
            ? t("dialog.createBacklog")
            : t("dialog.addToSprint")
      }
      maxWidth="sm"
    >
      <Stack spacing={2.25}>
        <TextField
          autoFocus
          required
          label={t("dialog.title")}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextField
          multiline
          minRows={3}
          label={t("dialog.description")}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
          <TextField
            select
            label={t("dialog.status")}
            value={status}
            onChange={(event) => setStatus(event.target.value as TaskStatus)}
          >
            <MenuItem value="backlog">{t("status.backlog")}</MenuItem>
            <MenuItem value="todo">{t("status.todo")}</MenuItem>
            <MenuItem value="in_progress">{t("status.in_progress")}</MenuItem>
            <MenuItem value="review">{t("status.review")}</MenuItem>
            <MenuItem value="done">{t("status.done")}</MenuItem>
          </TextField>
          <TextField
            select
            label={t("dialog.priority")}
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
          >
            <MenuItem value="low">{t("priority.low")}</MenuItem>
            <MenuItem value="medium">{t("priority.medium")}</MenuItem>
            <MenuItem value="high">{t("priority.high")}</MenuItem>
            <MenuItem value="urgent">{t("priority.urgent")}</MenuItem>
          </TextField>
        </Box>
        <PersianDatePicker
          label={t("dialog.dueDate")}
          value={dueDate}
          onChange={setDueDate}
        />
        <MemberSelect
          projectId={projectId}
          value={assigneeId}
          onChange={setAssigneeId}
        />
        <DialogActions sx={{ px: 0, pb: 0 }}>
          <Button variant="outlined" onClick={onClose}>
            {t("dialog.cancel")}
          </Button>
          <Button
            variant="contained"
            loading={loading}
            disabled={!title.trim() || !reporterId || loading}
            onClick={submit}
          >
            {task ? t("dialog.save") : t("dialog.add")}
          </Button>
        </DialogActions>
      </Stack>
    </BaseDialog>
  );
};
