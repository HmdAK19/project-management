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
import type { SprintTask } from "@features/tasks/types";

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
const statusLabel = {
  backlog: "Backlog",
  todo: "To do",
  in_progress: "In progress",
  review: "Review",
  done: "Done",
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
      <Table size="small" sx={{ minWidth: 760 }}>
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
            <TableCell>Work item</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Due date</TableCell>
            <TableCell>Assignee</TableCell>
            {!readOnly && <TableCell align="right">Actions</TableCell>}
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
                <Box sx={{ maxWidth: 430 }}>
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
                  label={task.priority}
                  sx={{ textTransform: "capitalize" }}
                />
              </TableCell>
              <TableCell>
                <Chip
                  size="small"
                  variant="outlined"
                  label={statusLabel[task.status]}
                />
              </TableCell>
              <TableCell>
                {task.dueDate ? (
                  new Intl.DateTimeFormat(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }).format(new Date(task.dueDate))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    Not set
                  </Typography>
                )}
              </TableCell>
              <TableCell>
                {task.assigneeName ?? (
                  <Typography variant="caption" color="text.secondary">
                    Unassigned
                  </Typography>
                )}
              </TableCell>
              {!readOnly && (
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton size="small" onClick={() => onEdit(task)}>
                      <Pencil size={16} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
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
