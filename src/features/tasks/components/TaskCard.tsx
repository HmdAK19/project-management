import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  useTheme,
  alpha,
  Avatar,
  ListItemButton,
  Popover,
} from "@mui/material";
import { Draggable } from "@hello-pangea/dnd";
import { Pencil, Trash2 } from "lucide-react";
import type { Task } from "@features/tasks/types";
import { TaskCardMeta } from "./ui";
import { useProjectMembers } from "@features/members/hooks";
import { useAssignTask } from "@features/tasks/hooks";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  dragDisabled?: boolean;
}

export const TaskCard = ({ task, index, onEdit, onDelete, dragDisabled = false }: TaskCardProps) => {
  const { t } = useTranslation(NAMESPACES.tasks);
  const theme = useTheme();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const members = useProjectMembers(task.projectId, { loadAll: true });
  const projectMembers =
    members.data?.pages.flatMap((page) => page.data) ?? [];
  const assign = useAssignTask(task.projectId, task.boardId);
  const chooseAssignee = (assigneeId: string | null) => { assign.mutate({ columnId: task.columnId, taskId: task.id, assigneeId }); setAnchor(null); };

  return (
    <Draggable draggableId={task.id} index={index} isDragDisabled={dragDisabled}>
      {(provided, snapshot) => (
        <Box
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          sx={{
            mb: 1.5,
          }}
        >
          <Card
            elevation={snapshot.isDragging ? 8 : 1}
            sx={{
              borderRadius: 2,
              cursor: dragDisabled ? "pointer" : "grab",
              transition: "all 0.2s ease",
              transform: snapshot.isDragging ? "rotate(3deg)" : "none",
              bgcolor: "background.paper",
              border: 1,
              borderColor: snapshot.isDragging ? "primary.main" : "divider",
              "&:hover": {
                borderColor: "primary.light",
                boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.15)}`,
                "& .task-actions": {
                  opacity: 1,
                },
              },
            }}
            onClick={() => onEdit?.(task)}
          >
            <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
              {/* Title */}
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: "text.primary",
                  lineHeight: 1.4,
                  mb: 1,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {task.title}
              </Typography>

              {/* Description Preview */}
              {task.description && (
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    lineHeight: 1.5,
                  }}
                >
                  {task.description}
                </Typography>
              )}

              {/* Meta Information */}
              <TaskCardMeta task={task} onAssigneeClick={(event) => setAnchor(event.currentTarget)} />
              <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} onClick={(event) => event.stopPropagation()}><Box sx={{ width: 240, py: .75 }}><Typography variant="caption" fontWeight={800} color="text.secondary" sx={{ px: 1.5, py: .5, display: "block" }}>{t("card.assignTo")}</Typography><ListItemButton selected={!task.assigneeId} onClick={() => chooseAssignee(null)}><Avatar sx={{ width: 28, height: 28, mr: 1.25, fontSize: 11 }}>—</Avatar><Typography variant="body2">{t("meta.unassigned")}</Typography></ListItemButton>{projectMembers.map((member) => <ListItemButton key={member.id} selected={task.assigneeId === member.userId} onClick={() => chooseAssignee(member.userId)}><Avatar sx={{ width: 28, height: 28, mr: 1.25, fontSize: 10, bgcolor: member.user.color }}>{member.user.avatar}</Avatar><Box><Typography variant="body2">{member.user.name}</Typography><Typography variant="caption" color="text.secondary">{t("card.openTasks", { count: Math.max(0, member.workload - member.completed) })}</Typography></Box></ListItemButton>)}</Box></Popover>

              {/* Action Buttons - visible on hover */}
              <Box
                className="task-actions"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  display: "flex",
                  gap: 0.5,
                  opacity: 0,
                  transition: "opacity 0.2s",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <IconButton
                  size="small"
                  onClick={() => onEdit?.(task)}
                  sx={{
                    color: "text.secondary",
                    bgcolor: "background.paper",
                    "&:hover": { color: "primary.main" },
                    boxShadow: 1,
                  }}
                >
                  <Pencil size={14} />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => onDelete?.(task)}
                  sx={{
                    color: "text.secondary",
                    bgcolor: "background.paper",
                    "&:hover": { color: "error.main" },
                    boxShadow: 1,
                  }}
                >
                  <Trash2 size={14} />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}
    </Draggable>
  );
};
