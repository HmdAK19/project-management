import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { columnService } from "@features/boards/services";
import type {
  Column,
  CreateColumnRequest,
  UpdateColumnRequest,
} from "@features/boards/types";
import type { AxiosError } from "axios";
import { useToast } from "@/shared/hooks/useToast";

const COLUMN_KEYS = {
  all: ["columns"] as const,
  lists: () => [...COLUMN_KEYS.all, "list"] as const,
  list: (projectId: string, boardId: string) =>
    [...COLUMN_KEYS.lists(), { projectId, boardId }] as const,
  details: () => [...COLUMN_KEYS.all, "detail"] as const,
  detail: (columnId: string) => [...COLUMN_KEYS.details(), columnId] as const,
};

// Get all columns for a board
export const useColumns = (projectId: string, boardId: string) => {
  return useQuery({
    queryKey: COLUMN_KEYS.list(projectId, boardId),
    queryFn: () => columnService.getColumns(projectId, boardId),
    enabled: !!projectId && !!boardId,
  });
};

// Create column mutation
export const useCreateColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateColumnRequest) => columnService.createColumn(data),
    onSuccess: (newColumn) => {
      queryClient.invalidateQueries({
        queryKey: COLUMN_KEYS.list(projectId, boardId),
      });
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Column created successfully", "success");
      return newColumn;
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to create column",
        "error"
      );
    },
  });
};

// Update column mutation
export const useUpdateColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateColumnRequest) => columnService.updateColumn(data),
    onSuccess: (updatedColumn) => {
      queryClient.setQueryData<Column>(
        COLUMN_KEYS.detail(updatedColumn.id),
        updatedColumn
      );
      queryClient.invalidateQueries({
        queryKey: COLUMN_KEYS.list(projectId, boardId),
      });
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Column updated successfully", "success");
      return updatedColumn;
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to update column",
        "error"
      );
    },
  });
};

// Delete column mutation
export const useDeleteColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (columnId: string) =>
      columnService.deleteColumn(projectId, boardId, columnId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: COLUMN_KEYS.list(projectId, boardId),
      });
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Column deleted successfully", "success");
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to delete column",
        "error"
      );
    },
  });
};
