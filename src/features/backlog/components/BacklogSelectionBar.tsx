import { Box, Button, Checkbox, Chip, MenuItem, Select } from "@mui/material";
import { Send } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { Sprint } from "@features/sprints";

import { componentStyles } from "./BacklogSelectionBar.styles";

interface Props {
  busy: boolean;
  selectedCount: number;
  sprints: Sprint[];
  targetSprintId: string;
  onClear: () => void;
  onPlan: () => void;
  onTargetChange: (sprintId: string) => void;
}

export const BacklogSelectionBar = ({
  busy,
  selectedCount,
  sprints,
  targetSprintId,
  onClear,
  onPlan,
  onTargetChange,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.backlog);
  if (!selectedCount) return null;

  return (
    <Box sx={componentStyles.root}>
      <Checkbox checked onChange={onClear} />
      <Chip
        label={t("selection.count", { count: selectedCount })}
        color="primary"
      />
      <Select
        size="small"
        displayEmpty
        value={targetSprintId}
        onChange={(event) => onTargetChange(event.target.value)}
        sx={componentStyles.destination}
      >
        <MenuItem value="" disabled>
          {t("selection.destination")}
        </MenuItem>
        {sprints.map((sprint) => (
          <MenuItem key={sprint.id} value={sprint.id}>
            {sprint.name} · {sprint.status}
          </MenuItem>
        ))}
      </Select>
      <Button
        variant="contained"
        size="small"
        startIcon={<Send size={16} />}
        disabled={!targetSprintId || busy}
        loading={busy}
        onClick={onPlan}
      >
        {t("selection.plan")}
      </Button>
      <Button size="small" onClick={onClear}>
        {t("selection.clear")}
      </Button>
    </Box>
  );
};
