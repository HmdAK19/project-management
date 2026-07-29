import {
  Box,
  Chip,
  IconButton,
  MenuItem,
  Select,
  Tooltip,
  Typography,
} from "@mui/material";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type { Sprint } from "@features/sprints/types";
import type { SprintTask } from "@features/tasks";
import { componentStyles } from "./SprintTaskRow.styles";

const priorityColor = {
  low: "default",
  medium: "info",
  high: "warning",
  urgent: "error",
} as const;
interface Props {
  busy: boolean;
  destinations: Sprint[];
  readOnly: boolean;
  sprint: Sprint;
  task: SprintTask;
  onDelete: () => void;
  onEdit: () => void;
  onMove: (sprintId?: string) => void;
}
export const SprintTaskRow = ({
  busy,
  destinations,
  readOnly,
  sprint,
  task,
  onDelete,
  onEdit,
  onMove,
}: Props) => {
  const { t } = useTranslation([NAMESPACES.sprints, NAMESPACES.tasks]);
  return (
    <Box sx={componentStyles.root}>
      <Box sx={componentStyles.summary}>
        <Typography variant="caption" color="text.secondary">
          {task.key}
        </Typography>
        <Typography variant="body2" fontWeight={650} noWrap>
          {task.title}
        </Typography>
      </Box>
      <Chip
        size="small"
        label={t(`priority.${task.priority}`, { ns: NAMESPACES.tasks })}
        color={priorityColor[task.priority]}
        sx={componentStyles.priority}
      />
      <Chip
        size="small"
        variant="outlined"
        label={t(`status.${task.status}`, { ns: NAMESPACES.tasks })}
        sx={componentStyles.status}
      />
      {!readOnly && (
        <Box sx={componentStyles.actions}>
          <Select
            size="small"
            value={sprint.id}
            disabled={busy}
            onChange={(event) => onMove(event.target.value || undefined)}
            sx={componentStyles.destination}
          >
            <MenuItem value="">{t("manager.backlog")}</MenuItem>
            <MenuItem value={sprint.id}>{sprint.name}</MenuItem>
            {destinations.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
          <Tooltip title={t("manager.edit")}>
            <IconButton size="small" onClick={onEdit}>
              <Pencil size={16} />
            </IconButton>
          </Tooltip>
          <Tooltip title={t("manager.delete")}>
            <IconButton size="small" color="error" onClick={onDelete}>
              <Trash2 size={16} />
            </IconButton>
          </Tooltip>
        </Box>
      )}
    </Box>
  );
};
