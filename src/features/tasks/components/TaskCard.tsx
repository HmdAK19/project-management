import { useState } from "react";

import { Draggable } from "@hello-pangea/dnd";
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  useTheme,
  Avatar,
  ListItemButton,
  Popover,
} from "@mui/material";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import { useProjectMembers } from "@features/members";

import { useAssignTask } from "../hooks";
import type { Task } from "../types";
import { componentStyles, getCardStyle } from "./TaskCard.styles";
import { TaskCardMeta } from "./ui";

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  dragDisabled?: boolean;
}

export const TaskCard = ({
  task,
  index,
  onEdit,
  onDelete,
  dragDisabled = false,
}: TaskCardProps) => {
  const { t } = useTranslation(NAMESPACES.tasks);
  const theme = useTheme();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const members = useProjectMembers(task.projectId, { loadAll: true });
  const projectMembers = members.data?.pages.flatMap((page) => page.data) ?? [];
  const assign = useAssignTask(task.projectId, task.boardId);
  const hasActions = Boolean(onEdit || onDelete);
  const chooseAssignee = (assigneeId: string | null) => {
    assign.mutate({ columnId: task.columnId, taskId: task.id, assigneeId });
    setAnchor(null);
  };

  return (
    <Draggable
      draggableId={task.id}
      index={index}
      isDragDisabled={dragDisabled}
    >
      {(provided, snapshot) => (
        <Box
          data-board-task-id={task.id}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          sx={componentStyles.root}
        >
          <Card
            elevation={snapshot.isDragging ? 8 : 1}
            sx={getCardStyle(theme, {
              dragDisabled,
              isDragging: snapshot.isDragging,
            })}
            onClick={() => onEdit?.(task)}
          >
            <CardContent sx={componentStyles.cardContent}>
              {/* Title */}
              <Typography variant="body2" sx={componentStyles.titleText}>
                {task.title}
              </Typography>

              {/* Description Preview */}
              {task.description && (
                <Typography
                  variant="caption"
                  sx={componentStyles.descriptionPreviewText}
                >
                  {task.description}
                </Typography>
              )}

              {/* Meta Information */}
              <TaskCardMeta
                task={task}
                onAssigneeClick={(event) => setAnchor(event.currentTarget)}
              />
              <Popover
                open={Boolean(anchor)}
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                onClick={(event) => event.stopPropagation()}
              >
                <Box sx={componentStyles.assignToContainer}>
                  <Typography
                    variant="caption"
                    fontWeight={800}
                    color="text.secondary"
                    sx={componentStyles.assignTo}
                  >
                    {t("card.assignTo")}
                  </Typography>
                  <ListItemButton
                    selected={!task.assigneeId}
                    onClick={() => chooseAssignee(null)}
                  >
                    <Avatar sx={componentStyles.unassignedAvatar}>—</Avatar>
                    <Typography variant="body2">
                      {t("meta.unassigned")}
                    </Typography>
                  </ListItemButton>
                  {projectMembers.map((member) => (
                    <ListItemButton
                      key={member.id}
                      selected={task.assigneeId === member.userId}
                      onClick={() => chooseAssignee(member.userId)}
                    >
                      <Avatar
                        sx={{
                          width: 28,
                          height: 28,
                          mr: 1.25,
                          fontSize: 10,
                          bgcolor: member.user.color,
                        }}
                      >
                        {member.user.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="body2">
                          {member.user.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t("card.openTasks", {
                            count: Math.max(
                              0,
                              member.workload - member.completed,
                            ),
                          })}
                        </Typography>
                      </Box>
                    </ListItemButton>
                  ))}
                </Box>
              </Popover>

              {hasActions && (
                <Box
                  className="task-actions"
                  sx={componentStyles.actionButtonsVisibleOnHoverContainer}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={(event) => event.stopPropagation()}
                >
                  {onEdit && (
                    <IconButton
                      size="small"
                      aria-label={t("dialog.edit")}
                      onClick={() => onEdit(task)}
                      sx={componentStyles.actionButtonsVisibleOnHoverAction}
                    >
                      <Pencil size={14} />
                    </IconButton>
                  )}
                  {onDelete && (
                    <IconButton
                      size="small"
                      aria-label={t("card.delete")}
                      onClick={() => onDelete(task)}
                      sx={componentStyles.iconAction}
                    >
                      <Trash2 size={14} />
                    </IconButton>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
      )}
    </Draggable>
  );
};
