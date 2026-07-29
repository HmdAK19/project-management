import { useEffect, useState } from "react";
import {
  Button,
  DialogActions,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import { BaseDialog } from "@shared/components";
import type { Sprint } from "@features/sprints/types";
import { NAMESPACES } from "@app/i18n";
import { componentStyles } from "./CompleteSprintDialog.styles";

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
  const { t } = useTranslation(NAMESPACES.sprints);
  const [destination, setDestination] = useState("");

  useEffect(() => setDestination(""), [open]);

  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={t("complete.title")}
      maxWidth="sm"
    >
      <Stack spacing={2.5}>
        <Typography>
          {t("complete.description", { name: sprint?.name })}
        </Typography>
        <FormControl fullWidth>
          <InputLabel>{t("complete.unfinished")}</InputLabel>
          <Select
            label={t("complete.unfinished")}
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            <MenuItem value="">{t("complete.backlog")}</MenuItem>
            {futureSprints.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <DialogActions sx={componentStyles.root}>
          <Button variant="outlined" onClick={onClose} disabled={loading}>
            {t("complete.cancel")}
          </Button>
          <Button
            variant="contained"
            color="success"
            loading={loading}
            onClick={() => onConfirm(destination || undefined)}
          >
            {t("complete.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </BaseDialog>
  );
};
