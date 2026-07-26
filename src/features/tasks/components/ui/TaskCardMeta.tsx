import { Box, Typography, Chip, Tooltip } from "@mui/material";
import type { ChipProps } from "@mui/material";
import { Calendar, CalendarRange, Tag } from "lucide-react";
import type { Task } from "@features/tasks/types";
import { PriorityDot, AssigneeAvatar } from "./PriorityBadge";
import { formatPersianDate } from "@shared/utils/date";

interface TaskCardMetaProps {
  task: Task;
  showLabels?: boolean;
  showAssignee?: boolean;
  showDueDate?: boolean;
}

export const TaskCardMeta = ({
  task,
  showLabels = true,
  showAssignee = true,
  showDueDate = true,
  onAssigneeClick,
}: TaskCardMetaProps & { onAssigneeClick?: (event: React.MouseEvent<HTMLElement>) => void }) => {
  const formatDate = (
    dateString: string,
  ): { text: string; color: ChipProps["color"] } => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: "Overdue", color: "error" };
    if (diffDays === 0) return { text: "Today", color: "warning" };
    if (diffDays === 1) return { text: "Tomorrow", color: "warning" };
    if (diffDays <= 7) return { text: `${diffDays} days`, color: "info" };

    return {
      text: formatPersianDate(date, { month: "short", day: "numeric" }),
      color: "default",
    };
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 1,
        mt: 1.5,
      }}
    >
      {/* Priority */}
      <Tooltip title={`Priority: ${task.priority}`}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <PriorityDot priority={task.priority} />
        </Box>
      </Tooltip>

      {/* Due Date */}
      {showDueDate && task.dueDate && (
        <Chip
          icon={<Calendar size={14} />}
          label={formatDate(task.dueDate).text}
          size="small"
          color={formatDate(task.dueDate).color}
          sx={{
            height: 24,
            fontSize: "0.7rem",
            "& .MuiChip-icon": {
              ml: 0.5,
            },
          }}
        />
      )}

      <Tooltip title={task.sprintName ? `Sprint: ${task.sprintName}` : "Not scheduled in a sprint"}>
        <Chip
          icon={<CalendarRange size={13} />}
          label={task.sprintName ?? "Backlog"}
          size="small"
          variant={task.sprintName ? "filled" : "outlined"}
          color={task.sprintName ? "primary" : "default"}
          sx={{ height: 24, maxWidth: 130, fontSize: "0.68rem", "& .MuiChip-label": { overflow: "hidden", textOverflow: "ellipsis" } }}
        />
      </Tooltip>

      {/* Labels */}
      {showLabels && task.labels && task.labels.length > 0 && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Tag size={14} style={{ opacity: 0.6 }} />
          <Typography
            variant="caption"
            sx={{
              fontSize: "0.7rem",
              color: "text.secondary",
            }}
          >
            {task.labels.length}
          </Typography>
        </Box>
      )}

      {/* Spacer */}
      <Box sx={{ flex: 1 }} />

      {/* Assignee */}
      {showAssignee && (
        <Tooltip title={task.assigneeName || "Unassigned"}>
          <Box onClick={(event) => { if (onAssigneeClick) { event.stopPropagation(); onAssigneeClick(event); } }} sx={{ cursor: onAssigneeClick ? "pointer" : "default" }}>
            <AssigneeAvatar name={task.assigneeName} size={24} />
          </Box>
        </Tooltip>
      )}
    </Box>
  );
};
