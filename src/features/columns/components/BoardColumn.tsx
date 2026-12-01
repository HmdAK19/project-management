import { Droppable, Draggable } from "@hello-pangea/dnd";
import { Box, useTheme, alpha, Button, Typography } from "@mui/material";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { Task } from "@features/tasks";
import { TaskCard } from "@features/tasks";

import type { Column as ColumnType } from "../types";
import { componentStyles } from "./BoardColumn.styles";
import { ColumnHeader } from "./ColumnHeader";

interface BoardColumnProps {
  column: ColumnType;
  index: number;
  onEditColumn?: (column: ColumnType) => void;
  onDeleteColumn?: (column: ColumnType) => void;
  onAddTask?: (column: ColumnType) => void;
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (task: Task) => void;
  taskDragDisabled?: boolean;
  columnDragDisabled?: boolean;
  contentDirection?: "ltr" | "rtl";
  isTaskDragActive?: boolean;
  isTaskPointerTarget?: boolean;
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
  columnDragDisabled = false,
  contentDirection = "ltr",
  isTaskDragActive = false,
  isTaskPointerTarget = false,
}: BoardColumnProps) => {
  const { t } = useTranslation(NAMESPACES.column);
  const theme = useTheme();

  return (
    <Draggable
      draggableId={column.id}
      index={index}
      isDragDisabled={columnDragDisabled}
    >
      {(provided, snapshot) => (
        <Box
          data-board-column-id={column.id}
          dir={contentDirection}
          ref={provided.innerRef}
          {...provided.draggableProps}
          sx={{
            width: "var(--board-column-width)",
            minWidth: "var(--board-column-width)",
            maxWidth: "var(--board-column-width)",
            height: "100%",
            maxHeight: "100%",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            bgcolor: alpha(theme.palette.background.default, 0.72),
            borderRadius: 2.5,
            border: 1,
            borderColor: snapshot.isDragging ? "primary.main" : "divider",
            transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
            boxShadow: snapshot.isDragging
              ? `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`
              : `0 8px 24px ${alpha(theme.palette.common.black, 0.04)}`,
            "&:hover": {
              borderColor: "primary.light",
            },
          }}
        >
          {/* Column Header */}
          <Box
            {...provided.dragHandleProps}
            sx={{
              position: "relative",
              p: 1.5,
              pl: 1.75,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              cursor: "grab",
              "&::before": {
                content: '""',
                position: "absolute",
                insetInlineStart: 0,
                top: 12,
                bottom: 12,
                width: 3,
                borderRadius: 4,
                bgcolor: column.color || "primary.main",
              },
            }}
          >
            <ColumnHeader
              title={column.title}
              taskCount={column.tasks?.length}
              color={column.color}
              onEdit={onEditColumn ? () => onEditColumn(column) : undefined}
              onDelete={
                onDeleteColumn && column.tasks.length === 0
                  ? () => onDeleteColumn(column)
                  : undefined
              }
              onAddTask={onAddTask ? () => onAddTask(column) : undefined}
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
                  p: 1.25,
                  minHeight: 100,
                  scrollbarWidth: "thin",
                  scrollbarColor: `${alpha(theme.palette.text.primary, 0.18)} transparent`,
                  bgcolor: (
                    isTaskDragActive
                      ? isTaskPointerTarget
                      : dropSnapshot.isDraggingOver
                  )
                    ? alpha(theme.palette.primary.main, 0.05)
                    : "transparent",
                  transition: "background-color 0.2s",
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
                  <Box sx={componentStyles.root}>
                    <Typography variant="caption" sx={componentStyles.empty}>
                      {t("board.empty")}
                    </Typography>
                  </Box>
                )}
              </Box>
            )}
          </Droppable>

          {onAddTask && (
            <Box sx={componentStyles.sectionFooter}>
              <Button
                fullWidth
                size="small"
                startIcon={<Plus size={16} />}
                onClick={() => onAddTask?.(column)}
                sx={{
                  justifyContent: "flex-start",
                  color: "text.secondary",
                  borderRadius: 1.5,
                  "&:hover": {
                    color: "primary.main",
                    bgcolor: alpha(theme.palette.primary.main, 0.07),
                  },
                }}
              >
                {t("board.addTask")}
              </Button>
            </Box>
          )}
        </Box>
      )}
    </Draggable>
  );
};
