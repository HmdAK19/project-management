import { Box, Stack } from "@mui/material";
import {
  ColumnCard,
  ColumnSkeleton,
  AddColumnInline,
} from "@features/columns/components";
import { useParams } from "react-router-dom";
import {
  useColumns,
  useCreateColumn,
  useDeleteColumn,
  useUpdateColumn,
} from "@/features/columns/hooks";
import { ErrorView } from "@/shared/components";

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

  const handleCreateColumn = (name: string) => {
    if (!projectId || !boardId) return;
    createColumn({ projectId, boardId, data: { name } });
  };

  const handleUpdateColumn = (columnId: string, name: string) => {
    if (!projectId || !boardId) return;

    console.log("hi", projectId, boardId, columnId, name);
    updateColumn({ projectId, boardId, columnId, data: { name } });
  };

  const handleDeleteColumn = (columnId: string) => {
    if (!projectId || !boardId) return;
    deleteColumn({ projectId, boardId, columnId });
  };

  if (error)
    return (
      <ErrorView description="خطایی در لود کردن لیست ستون‌ها رخ داده است" />
    );

  if (isColumnsLoading)
    return (
      <Stack direction="row" spacing={2}>
        {Array(3).map((i) => (
          <ColumnSkeleton key={i} />
        ))}
      </Stack>
    );

  return (
    <Stack
      direction="row"
      spacing={2}
      alignItems="flex-start"
      sx={{ overflowX: "auto" }}
    >
      {columns?.map((col) => (
        <ColumnCard
          key={col.id}
          column={col}
          onDelete={() => handleDeleteColumn(col.id)}
          onUpdate={(name) => handleUpdateColumn(col.id, name)}
        />
      ))}
      <AddColumnInline onCreate={handleCreateColumn} />
    </Stack>
  );
};

export default BoardDetailPage;
