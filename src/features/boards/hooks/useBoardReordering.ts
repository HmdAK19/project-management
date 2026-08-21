import { useMoveColumn } from "@features/columns";
import { useMoveTask } from "@features/tasks";

interface UseBoardReorderingOptions {
  projectId: string;
  boardId: string;
}

export const useBoardReordering = ({
  projectId,
  boardId,
}: UseBoardReorderingOptions) => {
  const moveTaskMutation = useMoveTask(projectId, boardId);
  const moveColumnMutation = useMoveColumn(projectId, boardId);

  return {
    moveTask: (
      taskId: string,
      sourceColumnId: string,
      destinationColumnId: string,
      sourceIndex: number,
      destinationIndex: number,
    ) =>
      moveTaskMutation.mutate({
        projectId,
        boardId,
        taskId,
        sourceColumnId,
        destinationColumnId,
        sourceIndex,
        destinationIndex,
      }),
    moveColumn: (
      columnId: string,
      sourceIndex: number,
      destinationIndex: number,
    ) =>
      moveColumnMutation.mutate({
        columnId,
        projectId,
        boardId,
        sourceIndex,
        destinationIndex,
      }),
  };
};
