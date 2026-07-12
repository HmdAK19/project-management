import { Box, Card, CardContent, Typography, IconButton, useTheme, alpha } from "@mui/material";
import { Draggable } from "@hello-pangea/dnd";
import { DotsThreeVertical, PencilSimple, Trash } from "@phosphor-icons/react";
import type { Task } from "@features/boards/types";
import { TaskCardMeta } from "../ui";

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

export const TaskCard = ({ task, index, onEdit, onDelete }: TaskCardProps) => {
  const theme = useTheme();

  return (
    <Draggable draggableId={task.id} index={index}>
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
              cursor: "grab",
              transition: "all 0.2s ease",
              transform: snapshot.isDragging ? "rotate(3deg)" : "none",
              bgcolor: "background.paper",
              border: 1,
              borderColor: snapshot.isDragging
                ? "primary.main"
                : "divider",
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
              <TaskCardMeta task={task} />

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
                  <PencilSimple size={14} />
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
                  <Trash size={14} />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}
    </Draggable>
  );
};
