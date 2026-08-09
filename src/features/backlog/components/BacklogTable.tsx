import {
  Box,
  Checkbox,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { SprintTask } from "@features/tasks";
import { formatPersianDate } from "@shared/utils/date";

import { componentStyles } from "./BacklogTable.styles";

interface Props {
  tasks: SprintTask[];
  selected: string[];
  disabled?: boolean;
  readOnly?: boolean;
  onSelectionChange: (ids: string[]) => void;
  onEdit: (task: SprintTask) => void;
  onDelete: (task: SprintTask) => void;
}

const priorityColor = {
  low: "default",
  medium: "info",
  high: "warning",
  urgent: "error",
} as const;

export const BacklogTable = ({
  tasks,
  selected,
  disabled,
  readOnly = false,
  onSelectionChange,
  onEdit,
  onDelete,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.backlog);

  const allSelected =
    tasks.length > 0 && tasks.every((task) => selected.includes(task.id));

  const toggleAll = () =>
    onSelectionChange(
      allSelected
        ? selected.filter((id) => !tasks.some((task) => task.id === id))
        : [...new Set([...selected, ...tasks.map((task) => task.id)])],
    );

  return (
    <TableContainer>
      <Table size="small" sx={componentStyles.root}>
        <TableHead>
          <TableRow>
            {!readOnly && (
              <TableCell padding="checkbox">
                <Checkbox
                  checked={allSelected}
                  indeterminate={
                    !allSelected &&
                    tasks.some((task) => selected.includes(task.id))
                  }
                  onChange={toggleAll}
                />
              </TableCell>
            )}
            <TableCell>{t("table.workItem")}</TableCell>
            <TableCell>{t("table.priority")}</TableCell>
            <TableCell>{t("table.status")}</TableCell>
            <TableCell>{t("table.dueDate")}</TableCell>
            <TableCell>{t("table.assignee")}</TableCell>
            {!readOnly && (
              <TableCell align="right">{t("table.actions")}</TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id} hover selected={selected.includes(task.id)}>
              {!readOnly && (
                <TableCell padding="checkbox">
                  <Checkbox
                    disabled={disabled}
                    checked={selected.includes(task.id)}
                    onChange={() =>
                      onSelectionChange(
                        selected.includes(task.id)
                          ? selected.filter((id) => id !== task.id)
                          : [...selected, task.id],
                      )
                    }
                  />
                </TableCell>
              )}
              <TableCell>
                <Box sx={componentStyles.constrainedContent}>
                  <Typography
                    variant="caption"
                    color="primary.main"
                    fontWeight={700}
                  >
                    {task.key}
                  </Typography>
                  <Typography variant="body2" fontWeight={650}>
                    {task.title}
                  </Typography>
                  {task.description && (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      noWrap
                      display="block"
                    >
                      {task.description}
                    </Typography>
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  size="small"
                  color={priorityColor[task.priority]}
                  label={t(`priority.${task.priority}`)}
                  sx={componentStyles.priorityBadge}
                />
              </TableCell>
              <TableCell>
                <Chip
                  size="small"
                  variant="outlined"
                  label={t(`status.${task.status}`)}
                />
              </TableCell>
              <TableCell>
                {task.dueDate ? (
                  formatPersianDate(task.dueDate)
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    {t("table.notSet")}
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                {task.assigneeName ?? (
                  <Typography variant="caption" color="text.secondary">
                    {t("table.unassigned")}
                  </Typography>
                )}
              </TableCell>
              {!readOnly && (
                <TableCell align="right">
                  <Tooltip title={t("table.edit")}>
                    <IconButton size="small" onClick={() => onEdit(task)}>
                      <Pencil size={16} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={t("table.delete")}>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onDelete(task)}
                    >
                      <Trash2 size={16} />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
