import { useCallback, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EmptyIcon from "@mui/icons-material/SignalCellularNoSimTwoTone";
import {
  useBoards,
  useCreateBoardHandler,
  useDeleteBoardHandler,
  useUpdateBoardHandler,
} from "@/features/boards/hooks";
import { EmptyView, ErrorView, VirtualGrid } from "@/shared/components";
import type { Board } from "@/features/boards/types";
import type { FormMode } from "@/shared/types";
import type { BoardFormValues } from "@/features/boards/types";
import { ROUTES } from "@/shared/constants/routes";
import {
  BoardFormDialog,
  DeleteBoardDialog,
  BoardListSkeleton,
  BoardCard,
} from "@/features/boards/components";

const ProjectDetailPage = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [openFormDialog, setOpenFormDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>("create");
  const [selectedBoard, setSelectedBoard] = useState<Board | null>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isBoardsLoading,
    error,
  } = useBoards(projectId);
  const { createBoard, isLoading: isCreateLoading } =
    useCreateBoardHandler(projectId);
  const { updateBoard, isLoading: isUpdateLoading } =
    useUpdateBoardHandler(projectId);
  const { deleteBoard, isLoading: isDeleteLoading } =
    useDeleteBoardHandler(projectId);

  const boards = useMemo(
    () => data?.pages.flatMap((b) => b.data) ?? [],
    [data]
  );

  const openBoardForm = useCallback((mode: FormMode, board?: Board) => {
    setFormMode(mode);
    setSelectedBoard(board ?? null);
    setOpenFormDialog(true);
  }, []);

  const handleFormSubmit = useCallback(
    async (formData: BoardFormValues) => {
      if (formMode === "create") {
        await createBoard(formData);
      } else if (selectedBoard) {
        await updateBoard(selectedBoard, formData);
      }
      setOpenFormDialog(false);
    },
    [formMode, selectedBoard, createBoard, updateBoard]
  );

  const handleDeleteConfirm = useCallback(async () => {
    if (selectedBoard) {
      await deleteBoard(selectedBoard);
      setOpenDeleteDialog(false);
    }
  }, [selectedBoard, deleteBoard]);

  const handleEdit = useCallback(
    (board: Board) => openBoardForm("edit", board),
    [openBoardForm]
  );

  const handleDelete = useCallback((board: Board) => {
    setSelectedBoard(board);
    setOpenDeleteDialog(true);
  }, []);

  const handleDetail = useCallback(
    (board: Board) => {
      if (!projectId) return;
      navigate(ROUTES.BOARD_DETAIL(projectId, board.id));
    },
    [navigate, projectId]
  );

  const getInitialFormData = useCallback((): BoardFormValues => {
    return selectedBoard && formMode === "edit"
      ? { ...selectedBoard }
      : { name: "" };
  }, [selectedBoard, formMode]);

  if (!projectId) return <EmptyView description="پروژه‌ای انتخاب نشده است." />;
  if (error)
    return <ErrorView description="خطایی در لود کردن لیست بردها رخ داده است" />;

  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        spacing={2}
        mb={3}
      >
        <Typography variant="h5" fontWeight={600}>
          Projects
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ alignSelf: { xs: "stretch", sm: "flex-end" } }}
          onClick={() => openBoardForm("create")}
        >
          Create
        </Button>
      </Stack>
      {boards.length === 0 ? (
        <EmptyView
          icon={<EmptyIcon />}
          size="sm"
          description="هیچ بردی وجود ندارد"
        />
      ) : (
        <VirtualGrid<Board>
          data={boards}
          renderItem={(board) => (
            <BoardCard
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDetail={handleDetail}
              board={board}
              height={150}
            />
          )}
          loadMore={fetchNextPage}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          isLoading={isBoardsLoading}
          columns={{ xs: 1, sm: 3, md: 5, lg: 6, xl: 9 }}
          overscan={400}
          skeletons={BoardListSkeleton}
        />
      )}

      <BoardFormDialog
        open={openFormDialog}
        onClose={() => setOpenFormDialog(false)}
        onSubmit={handleFormSubmit}
        mode={formMode}
        loading={formMode === "create" ? isCreateLoading : isUpdateLoading}
        initialData={getInitialFormData()}
      />
      <DeleteBoardDialog
        boardName={selectedBoard?.name}
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        loading={isDeleteLoading}
      />
    </Box>
  );
};

export default ProjectDetailPage;
