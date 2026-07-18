import { useEffect, useState } from "react";
import { Box, Button, DialogActions, Stack, TextField } from "@mui/material";
import { BaseDialog } from "@shared/components";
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
      title={sprint ? "Edit sprint" : "Plan a new sprint"}
      maxWidth="sm"
    >
      <Stack spacing={2.25}>
        <TextField
          autoFocus
          required
          label="Sprint name"
          placeholder="e.g. Sprint 12 — Checkout polish"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <TextField
          multiline
          minRows={3}
          label="Sprint goal"
          placeholder="What outcome should the team achieve?"
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
        />
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
          <TextField
            type="date"
            label="Start date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            type="date"
            label="End date"
            value={endDate}
            error={invalidRange}
            helperText={invalidRange ? "End date must be after start date" : undefined}
            onChange={(event) => setEndDate(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>
        <DialogActions sx={{ px: 0, pb: 0 }}>
          <Button variant="outlined" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button
            variant="contained"
            onClick={submit}
            loading={loading}
            disabled={!name.trim() || invalidRange || loading}
          >
            {sprint ? "Save changes" : "Create sprint"}
          </Button>
        </DialogActions>
      </Stack>
    </BaseDialog>
  );
};
