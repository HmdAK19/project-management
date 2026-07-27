import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { Box, Button, DialogActions, Stack, TextField } from "@mui/material";
import { BaseDialog, PersianDatePicker } from "@shared/components";
import type { Sprint, SprintPayload } from "@features/sprints/types";

interface SprintDialogProps {
  open: boolean;
  projectId: string;
  sprint?: Sprint | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (payload: SprintPayload) => void;
}

export const SprintDialog = ({
  open,
  projectId,
  sprint,
  loading = false,
  onClose,
  onSubmit,
}: SprintDialogProps) => {
  const { t } = useTranslation(NAMESPACES.sprints);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    setName(sprint?.name ?? "");
    setGoal(sprint?.goal ?? "");
    setStartDate(sprint?.startDate ?? "");
    setEndDate(sprint?.endDate ?? "");
  }, [open, sprint]);

  const invalidRange = Boolean(startDate && endDate && endDate < startDate);
  const submit = () => {
    if (!name.trim() || invalidRange) return;
    onSubmit({
      projectId,
      name: name.trim(),
      goal: goal.trim() || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    });
  };

  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={sprint ? t("dialog.edit") : t("dialog.create")}
      maxWidth="sm"
    >
      <Stack spacing={2.25}>
        <TextField
          autoFocus
          required
          label={t("dialog.name")}
          placeholder={t("dialog.namePlaceholder")}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <TextField
          multiline
          minRows={3}
          label={t("dialog.goal")}
          placeholder={t("dialog.goalPlaceholder")}
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
          <PersianDatePicker
            label={t("dialog.startDate")}
            value={startDate}
            onChange={setStartDate}
            maxDate={endDate || undefined}
          />
          <PersianDatePicker
            label={t("dialog.endDate")}
            value={endDate}
            minDate={startDate || undefined}
            error={invalidRange}
            helperText={invalidRange ? t("dialog.invalidRange") : undefined}
            onChange={setEndDate}
          />
        </Box>
        <DialogActions sx={{ px: 0, pb: 0 }}>
          <Button variant="outlined" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={submit}
            loading={loading}
            disabled={!name.trim() || invalidRange || loading}
          >
            {sprint ? t("dialog.save") : t("dialog.submit")}
          </Button>
        </DialogActions>
      </Stack>
    </BaseDialog>
  );
};
