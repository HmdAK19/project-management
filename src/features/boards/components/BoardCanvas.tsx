import { useEffect, useState } from "react";

import {
  DragDropContext,
  Droppable,
  type DragStart,
  type DropResult,
} from "@hello-pangea/dnd";
import { Box, Button, useTheme, alpha } from "@mui/material";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { Column as ColumnType } from "@features/columns";
import { BoardColumn } from "@features/columns";
import type { Task } from "@features/tasks";

import type { Board } from "../types";
import { useHorizontalDragAutoScroll } from "../hooks/useHorizontalDragAutoScroll";
import type { PointerPosition } from "../hooks/useHorizontalDragAutoScroll";
import { componentStyles } from "./BoardCanvas.styles";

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
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [pointerTargetColumnId, setPointerTargetColumnId] = useState<
    string | null
  >(null);
  const renderedColumns = isRtl ? [...columns].reverse() : columns;

  const findPointerTargetColumn = ({ x, y }: PointerPosition) => {
    const column = document
      .elementsFromPoint(x, y)
      .find((element) => element.hasAttribute("data-board-column-id"));
    return column?.getAttribute("data-board-column-id") ?? null;
  };

  const findPointerTaskDestination = (
    position: PointerPosition,
    activeTaskId: string,
  ) => {
    const droppableId = findPointerTargetColumn(position);
    if (!droppableId) return null;

    const columnElement = document.querySelector<HTMLElement>(
      `[data-board-column-id="${CSS.escape(droppableId)}"]`,
    );
    if (!columnElement) return null;

    const taskElements = Array.from(
      columnElement.querySelectorAll<HTMLElement>("[data-board-task-id]"),
    ).filter((element) => element.dataset.boardTaskId !== activeTaskId);
    const index = taskElements.findIndex((element) => {
      const bounds = element.getBoundingClientRect();
      return position.y < bounds.top + bounds.height / 2;
    });

    return {
      droppableId,
      index: index === -1 ? taskElements.length : index,
    };
  };

  const horizontalAutoScroll = useHorizontalDragAutoScroll({
    onPointerPositionChange: (position) =>
      setPointerTargetColumnId(findPointerTargetColumn(position)),
  });

  useEffect(() => {
    setColumns(board.columns);
  }, [board.columns]);

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, type } = result;
    const pointer = horizontalAutoScroll.getPointerPosition();
    const physicalDestination =
      result.type === "TASK" && pointer
        ? findPointerTaskDestination(pointer, result.draggableId)
        : null;
    horizontalAutoScroll.stop();
    setDraggedTaskId(null);
    setPointerTargetColumnId(null);
    const resolvedDestination =
      type === "TASK" && physicalDestination
        ? physicalDestination
        : destination;
    if (!resolvedDestination) return;

    if (
      source.droppableId === resolvedDestination.droppableId &&
      source.index === resolvedDestination.index
    ) {
      return;
    }

    if (type === "COLUMN") {
      if (columnDragDisabled) return;
      const reorderedRenderedColumns = Array.from(renderedColumns);
      const [removedColumn] = reorderedRenderedColumns.splice(source.index, 1);
      reorderedRenderedColumns.splice(
        resolvedDestination.index,
        0,
        removedColumn,
      );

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

    if (type === "TASK") {
      const sourceColumn = columns.find((col) => col.id === source.droppableId);
      const destColumn = columns.find(
        (col) => col.id === resolvedDestination.droppableId,
      );

      if (!sourceColumn || !destColumn) return;

      // Same column
      if (source.droppableId === resolvedDestination.droppableId) {
        const sameColumnTasks = Array.from(sourceColumn.tasks);
        const [removedTask] = sameColumnTasks.splice(source.index, 1);
        sameColumnTasks.splice(resolvedDestination.index, 0, removedTask);

        const updatedColumns = columns.map((col) =>
          col.id === source.droppableId
            ? { ...col, tasks: sameColumnTasks }
            : col,
        );
        setColumns(updatedColumns);
      } else {
        const sourceTasks = Array.from(sourceColumn.tasks);
        const destTasks = Array.from(destColumn.tasks);
        const [removedTask] = sourceTasks.splice(source.index, 1);
        destTasks.splice(resolvedDestination.index, 0, removedTask);

        const updatedColumns = columns.map((col) => {
          if (col.id === source.droppableId) {
            return { ...col, tasks: sourceTasks };
          }
          if (col.id === resolvedDestination.droppableId) {
            return { ...col, tasks: destTasks };
          }
          return col;
        });

        setColumns(updatedColumns);
      }

      onMoveTask(
        result.draggableId,
        source.droppableId,
        resolvedDestination.droppableId,
        source.index,
        resolvedDestination.index,
      );
    }
  };

  const handleDragStart = (start: DragStart) => {
    if (start.type === "TASK") {
      setDraggedTaskId(start.draggableId);
      horizontalAutoScroll.start();
    }
  };

  const addColumnControl = onAddColumn ? (
    <Box dir={isRtl ? "rtl" : "ltr"} sx={componentStyles.root}>
      <Button
        variant="outlined"
        startIcon={<Plus size={18} />}
        onClick={onAddColumn}
        sx={{
          width: "100%",
          minHeight: 112,
          gap: 1,
          borderStyle: "dashed",
          borderWidth: 2,
          borderRadius: 3,
          borderColor: "divider",
          color: "text.secondary",
          "& .MuiButton-startIcon": { m: 0 },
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
  ) : null;

  return (
    <DragDropContext
      onBeforeDragStart={horizontalAutoScroll.stop}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <Droppable droppableId="board" type="COLUMN" direction="horizontal">
        {(provided) => (
          <Box
            dir="ltr"
            ref={(node: HTMLElement | null) => {
              provided.innerRef(node);
              horizontalAutoScroll.setContainerRef(node);
            }}
            {...provided.droppableProps}
            sx={{
              display: "flex",
              gap: { xs: 1.25, sm: 1.75 },
              overflowX: "auto",
              overflowY: "hidden",
              p: { xs: 1.25, sm: 2 },
              scrollSnapType: draggedTaskId
                ? "none"
                : { xs: "x proximity", sm: "none" },
              "& > *": { scrollSnapAlign: "start" },
              height: "100%",
              minHeight: 0,
              "--board-column-width": { xs: "calc(100vw - 40px)", sm: "336px" },
              backgroundImage: `radial-gradient(circle at top, ${alpha(theme.palette.primary.main, 0.045)}, transparent 34%)`,
            }}
          >
            {isRtl && addColumnControl}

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
                isTaskDragActive={draggedTaskId !== null}
                isTaskPointerTarget={pointerTargetColumnId === column.id}
              />
            ))}
            {provided.placeholder}

            {!isRtl && addColumnControl}
          </Box>
        )}
      </Droppable>
    </DragDropContext>
  );
};
