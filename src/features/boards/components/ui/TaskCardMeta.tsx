import { Box, Typography, Chip, Avatar, IconButton, Tooltip } from "@mui/material";
import { Calendar, Users, Tag } from "@phosphor-icons/react";
import type { Task } from "@features/boards/types";
import { PriorityDot, AssigneeAvatar } from "./PriorityBadge";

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
}: TaskCardMetaProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: "Overdue", color: "error" };
    if (diffDays === 0) return { text: "Today", color: "warning" };
    if (diffDays === 1) return { text: "Tomorrow", color: "warning" };
    if (diffDays <= 7) return { text: `${diffDays} days`, color: "info" };

    return {
      text: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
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
          color={formatDate(task.dueDate).color as any}
          sx={{
            height: 24,
            fontSize: "0.7rem",
            "& .MuiChip-icon": {
              ml: 0.5,
            },
          }}
        />
      )}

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
          <Box>
            <AssigneeAvatar name={task.assigneeName} size={24} />
          </Box>
        </Tooltip>
      )}
    </Box>
  );
};
