import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { Columns } from "@features/columns/components";
import {
  useColumns,
  useCreateColumn,
  useDeleteColumn,
  useUpdateColumn,
} from "@/features/columns/hooks";
import {
  useCreateTask,
  useDeleteTask,
  useUpdateTask,
} from "@/features/tasks/hooks";
import {
  ColumnActionsContext,
  type ColumnActions,
} from "@/features/columns/context";

const BoardDetailPage = () => {
  const { projectId, boardId } = useParams();
  const {
    data: columns,
    isLoading: isColumnsLoading,
    error,
  } = useColumns(projectId, boardId);

  const { mutate: createColumn } = useCreateColumn(projectId, boardId);
  const { mutate: deleteColumn } = useDeleteColumn(projectId, boardId);
  const { mutate: updateColumn } = useUpdateColumn(projectId, boardId);
  const { mutate: createTask } = useCreateTask(projectId, boardId);
  const { mutate: updateTask } = useUpdateTask(projectId, boardId);
  const { mutate: deleteTask } = useDeleteTask(projectId, boardId);

  const actions = useMemo<ColumnActions>(
    () => ({
      createColumn: (name) => {
        if (!projectId || !boardId) return;
        createColumn({ projectId, boardId, data: { name } });
      },
      updateColumn: (columnId, name) => {
        if (!projectId || !boardId) return;
        updateColumn({ projectId, boardId, columnId, data: { name } });
      },
      deleteColumn: (columnId) => {
        if (!projectId || !boardId) return;
        deleteColumn({ projectId, boardId, columnId });
      },
      createTask: (columnId, title) => {
        if (!projectId || !boardId) return;
        createTask({ projectId, boardId, columnId, data: { title } });
      },
      updateTask: (columnId, taskId, title) => {
        if (!projectId || !boardId) return;
        updateTask({ projectId, boardId, columnId, taskId, data: { title } });
      },
      deleteTask: (columnId, taskId) => {
        if (!projectId || !boardId) return;
        deleteTask({ projectId, boardId, columnId, taskId });
      },
    }),
    [
      projectId,
      boardId,
      createColumn,
      updateColumn,
      deleteColumn,
      createTask,
      updateTask,
    ]
  );

  return (
    <ColumnActionsContext.Provider value={actions}>
      <Columns columns={columns} loading={isColumnsLoading} error={error} />
    </ColumnActionsContext.Provider>
  );
};

export default BoardDetailPage;
