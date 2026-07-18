import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useToast } from "@/shared/hooks/useToast";
import { boardKeys } from "@features/boards/api/queryKeys";
import { columnKeys } from "@features/columns/api/queryKeys";
import { columnService } from "@features/columns/services";
import type {
  Column,
  CreateColumnRequest,
  MoveColumnRequest,
  UpdateColumnRequest,
} from "@features/columns/types";

const getErrorMessage = (error: AxiosError, fallback: string) =>
  typeof error.response?.data === "string" ? error.response.data : fallback;

const useColumnInvalidation = (projectId: string, boardId: string) => {
  const queryClient = useQueryClient();
  return () => Promise.all([
    queryClient.invalidateQueries({ queryKey: columnKeys.list(projectId, boardId) }),
    queryClient.invalidateQueries({ queryKey: boardKeys.detail(boardId) }),
  ]);
};

export const useColumns = (projectId: string, boardId: string) =>
  useQuery({
    queryKey: columnKeys.list(projectId, boardId),
    queryFn: () => columnService.getColumns(projectId, boardId),
    enabled: Boolean(projectId && boardId),
  });

export const useCreateColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useColumnInvalidation(projectId, boardId);
  return useMutation({
    mutationFn: (data: CreateColumnRequest) => columnService.createColumn(data),
    onSuccess: async () => {
      await invalidate();
      showToast("Column created successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to create column"), "error"),
  });
};

export const useUpdateColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const invalidate = useColumnInvalidation(projectId, boardId);
  return useMutation({
    mutationFn: (data: UpdateColumnRequest) => columnService.updateColumn(data),
    onSuccess: async (column) => {
      queryClient.setQueryData<Column>(columnKeys.detail(column.id), column);
      await invalidate();
      showToast("Column updated successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to update column"), "error"),
  });
};

export const useDeleteColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useColumnInvalidation(projectId, boardId);
  return useMutation({
    mutationFn: (columnId: string) =>
      columnService.deleteColumn(projectId, boardId, columnId),
    onSuccess: async () => {
      await invalidate();
      showToast("Column deleted successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to delete column"), "error"),
  });
};

export const useMoveColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useColumnInvalidation(projectId, boardId);
  return useMutation({
    mutationFn: (data: MoveColumnRequest) => columnService.moveColumn(data),
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to move column"), "error"),
    onSettled: invalidate,
  });
};