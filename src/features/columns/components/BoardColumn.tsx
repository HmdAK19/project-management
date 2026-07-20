import { Box, useTheme, alpha, Button, Typography } from "@mui/material";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import type { Column as ColumnType } from "@features/columns/types";
import type { Task } from "@features/tasks/types";
import { TaskCard } from "@features/tasks/components";
import { ColumnHeader } from "./ui";

interface BoardColumnProps {
  column: ColumnType;
  index: number;
  onEditColumn?: (column: ColumnType) => void;
  onDeleteColumn?: (column: ColumnType) => void;
  onAddTask?: (column: ColumnType) => void;
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (task: Task) => void;
  taskDragDisabled?: boolean;
}

export const BoardColumn = ({
  column,
  index,
  onEditColumn,
  onDeleteColumn,
  onAddTask,
  onEditTask,
  onDeleteTask,
  taskDragDisabled = false,
}: BoardColumnProps) => {
  const theme = useTheme();

  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided, snapshot) => (
        <Box
          ref={provided.innerRef}
          {...provided.draggableProps}
          sx={{
            width: { xs: "calc(100vw - 48px)", sm: 320 },
            minWidth: { xs: "calc(100vw - 48px)", sm: 320 },
            maxWidth: 320,
            height: "100%",
            maxHeight: "100%",
            display: "flex",
            flexDirection: "column",
            bgcolor: alpha(theme.palette.background.default, 0.6),
            borderRadius: 3,
            border: 1,
            borderColor: snapshot.isDragging ? "primary.main" : "divider",
            transition: "border-color 0.2s, box-shadow 0.2s",
            boxShadow: snapshot.isDragging
              ? `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`
              : "none",
            "&:hover": {
              borderColor: "primary.light",
            },
          }}
        >
          {/* Column Header */}
          <Box
            {...provided.dragHandleProps}
            sx={{
              p: { xs: 1.5, sm: 2 },
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
              cursor: "grab",
            }}
          >
            <ColumnHeader
              title={column.title}
              taskCount={column.tasks?.length}
              color={column.color}
              onEdit={() => onEditColumn?.(column)}
              onDelete={() => onDeleteColumn?.(column)}
              onAddTask={() => onAddTask?.(column)}
            />
          </Box>

          {/* Tasks List */}
          <Droppable droppableId={column.id} type="TASK">
            {(dropProvided, dropSnapshot) => (
              <Box
                ref={dropProvided.innerRef}
                {...dropProvided.droppableProps}
                sx={{
                  flex: 1,
                  overflowY: "auto",
                  overflowX: "hidden",
                  p: { xs: 1, sm: 1.5 },
                  minHeight: 100,
                  bgcolor: dropSnapshot.isDraggingOver
                    ? alpha(theme.palette.primary.main, 0.05)
                    : "transparent",
                  transition: "background-color 0.2s",
                  "&::-webkit-scrollbar": {
                    width: 6,
                  },
                  "&::-webkit-scrollbar-track": {
                    bgcolor: "transparent",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    bgcolor: alpha(theme.palette.divider, 0.5),
                    borderRadius: 3,
                    "&:hover": {
                      bgcolor: theme.palette.divider,
                    },
                  },
                }}
              >
                {column.tasks?.map((task, taskIndex) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    index={taskIndex}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                    dragDisabled={taskDragDisabled}
                  />
                ))}
                {dropProvided.placeholder}

                {/* Empty State */}
                {column.tasks?.length === 0 && !dropSnapshot.isDraggingOver && (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      py: 4,
                      color: "text.disabled",
                    }}
                  >
                    <Typography variant="caption" sx={{ mb: 1 }}>
                      No tasks yet
                    </Typography>
                    <Button
                      size="small"
                      startIcon={<Plus size={14} />}
                      onClick={() => onAddTask?.(column)}
                      sx={{ fontSize: "0.75rem" }}
                    >
                      Add Task
                    </Button>
                  </Box>
                )}
              </Box>
            )}
          </Droppable>
        </Box>
      )}
    </Draggable>
  );
};
