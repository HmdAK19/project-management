import { useEffect, useState } from "react";
import { Box, Button, useTheme, alpha } from "@mui/material";
import { DragDropContext, Droppable, type DropResult } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import type { Board } from "@features/boards/types";
import type { Column as ColumnType } from "@features/columns/types";
import type { Task } from "@features/tasks/types";
import { BoardColumn } from "@features/columns/components";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

interface BoardCanvasProps {
  board: Board;
  onMoveTask: (
    taskId: string,
    sourceColumnId: string,
    destinationColumnId: string,
    sourceIndex: number,
    destinationIndex: number,
  ) => void;
  onMoveColumn: (
    columnId: string,
    sourceIndex: number,
    destinationIndex: number,
  ) => void;
  onAddColumn?: () => void;
  onEditColumn?: (column: ColumnType) => void;
  onDeleteColumn?: (column: ColumnType) => void;
  onAddTask?: (column: ColumnType) => void;
  onEditTask?: (task: Task) => void;
  onDeleteTask?: (task: Task) => void;
  taskDragDisabled?: boolean;
  columnDragDisabled?: boolean;
}

export const BoardCanvas = ({
  board,
  onMoveTask,
  onMoveColumn,
  onAddColumn,
  onEditColumn,
  onDeleteColumn,
  onAddTask,
  onEditTask,
  onDeleteTask,
  taskDragDisabled = false,
  columnDragDisabled = false,
}: BoardCanvasProps) => {
  const { t, i18n } = useTranslation(NAMESPACES.column);
  const isRtl = i18n.dir() === "rtl";
  const theme = useTheme();
  const [columns, setColumns] = useState(board.columns);
  const renderedColumns = isRtl ? [...columns].reverse() : columns;

  useEffect(() => {
    setColumns(board.columns);
  }, [board.columns]);

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, type } = result;

    // Dropped outside the list
    if (!destination) return;

    // Dropped in the same position
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Moving columns
    if (type === "COLUMN") {
      if (columnDragDisabled) return;
      const reorderedRenderedColumns = Array.from(renderedColumns);
      const [removedColumn] = reorderedRenderedColumns.splice(source.index, 1);
      reorderedRenderedColumns.splice(destination.index, 0, removedColumn);

      const reorderedColumns = isRtl
        ? reorderedRenderedColumns.reverse()
        : reorderedRenderedColumns;
      const sourceIndex = columns.findIndex(
        (column) => column.id === removedColumn.id,
      );
      const destinationIndex = reorderedColumns.findIndex(
        (column) => column.id === removedColumn.id,
      );

      setColumns(reorderedColumns);
      onMoveColumn(removedColumn.id, sourceIndex, destinationIndex);
      return;
    }

    // Moving tasks
    if (type === "TASK") {
      const sourceColumn = columns.find((col) => col.id === source.droppableId);
      const destColumn = columns.find(
        (col) => col.id === destination.droppableId,
      );

      if (!sourceColumn || !destColumn) return;

      // Same column
      if (source.droppableId === destination.droppableId) {
        const sameColumnTasks = Array.from(sourceColumn.tasks);
        const [removedTask] = sameColumnTasks.splice(source.index, 1);
        sameColumnTasks.splice(destination.index, 0, removedTask);

        const updatedColumns = columns.map((col) =>
          col.id === source.droppableId
            ? { ...col, tasks: sameColumnTasks }
            : col,
        );
        setColumns(updatedColumns);
      } else {
        // Different columns
        const sourceTasks = Array.from(sourceColumn.tasks);
        const destTasks = Array.from(destColumn.tasks);
        const [removedTask] = sourceTasks.splice(source.index, 1);
        destTasks.splice(destination.index, 0, removedTask);

        const updatedColumns = columns.map((col) => {
          if (col.id === source.droppableId) {
            return { ...col, tasks: sourceTasks };
          }
          if (col.id === destination.droppableId) {
            return { ...col, tasks: destTasks };
          }
          return col;
        });

        setColumns(updatedColumns);
      }

      onMoveTask(
        result.draggableId,
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index,
      );
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="board" type="COLUMN" direction="horizontal">
        {(provided) => (
          <Box
            dir="ltr"
            ref={provided.innerRef}
            {...provided.droppableProps}
            sx={{
              display: "flex",
              gap: { xs: 1.25, sm: 1.75 },
              overflowX: "auto",
              overflowY: "hidden",
              p: { xs: 1.25, sm: 2 },
              scrollSnapType: { xs: "x proximity", sm: "none" },
              "& > *": { scrollSnapAlign: "start" },
              height: "100%",
              minHeight: 0,
              "--board-column-width": { xs: "calc(100vw - 40px)", sm: "336px" },
              backgroundImage: `radial-gradient(circle at top, ${alpha(theme.palette.primary.main, 0.045)}, transparent 34%)`,
            }}
          >
            {renderedColumns.map((column, index) => (
              <BoardColumn
                key={column.id}
                column={column}
                index={index}
                contentDirection={isRtl ? "rtl" : "ltr"}
                onEditColumn={onEditColumn}
                onDeleteColumn={onDeleteColumn}
                onAddTask={onAddTask}
                onEditTask={onEditTask}
                onDeleteTask={onDeleteTask}
                taskDragDisabled={taskDragDisabled}
                columnDragDisabled={columnDragDisabled}
              />
            ))}
            {provided.placeholder}

            {/* Add Column Button */}
            {onAddColumn && (
              <Box
                sx={{
                  minWidth: "var(--board-column-width)",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Button
                  variant="outlined"
                  startIcon={<Plus size={18} />}
                  onClick={onAddColumn}
                  sx={{
                    width: "100%",
                    minHeight: 112,
                    borderStyle: "dashed",
                    borderWidth: 2,
                    borderRadius: 3,
                    borderColor: "divider",
                    color: "text.secondary",
                    "&:hover": {
                      borderColor: "primary.main",
                      color: "primary.main",
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                    },
                  }}
                >
                  {t("board.addColumn")}
                </Button>
              </Box>
            )}
          </Box>
        )}
      </Droppable>
    </DragDropContext>
  );
};
