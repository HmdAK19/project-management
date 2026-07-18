import { useEffect, useState } from "react";
import { Button, DialogActions, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from "@mui/material";
import { BaseDialog } from "@shared/components";
import type { Sprint } from "@features/sprints/types";

interface CompleteSprintDialogProps {
  open: boolean;
  sprint: Sprint | null;
  futureSprints: Sprint[];
  loading?: boolean;
  onClose: () => void;
  onConfirm: (moveToSprintId?: string) => void;
}

export const CompleteSprintDialog = ({
  open,
  sprint,
  futureSprints,
  loading = false,
  onClose,
  onConfirm,
}: CompleteSprintDialogProps) => {
  const [destination, setDestination] = useState("");
  useEffect(() => setDestination(""), [open]);

  return (
    <BaseDialog open={open} onClose={onClose} title="Complete sprint" maxWidth="sm">
      <Stack spacing={2.5}>
        <Typography>
          Complete <strong>{sprint?.name}</strong>. Choose where unfinished work should go.
        </Typography>
        <FormControl fullWidth>
          <InputLabel>Unfinished tasks</InputLabel>
          <Select
            label="Unfinished tasks"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            <MenuItem value="">Move to backlog (no sprint)</MenuItem>
            {futureSprints.map((option) => (
              <MenuItem key={option.id} value={option.id}>{option.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <DialogActions sx={{ px: 0, pb: 0 }}>
          <Button variant="outlined" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button variant="contained" color="success" loading={loading} onClick={() => onConfirm(destination || undefined)}>
            Complete sprint
          </Button>
        </DialogActions>
      </Stack>
    </BaseDialog>
  );
};
