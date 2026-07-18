import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { boardKeys } from "@features/boards/api/queryKeys";
import { boardService } from "@features/boards/services";
import type {
  Board,
  CreateBoardRequest,
  UpdateBoardRequest,
} from "@features/boards/types";
import type { AxiosError } from "axios";
import { useToast } from "@/shared/hooks/useToast";

// Get all boards for a project
export const useBoards = (projectId: string) => {
  return useQuery({
    queryKey: boardKeys.list(projectId),
    queryFn: () => boardService.getBoards(projectId),
    enabled: !!projectId,
  });
};

// Get single board with columns and tasks
export const useBoard = (boardId: string) => {
  return useQuery({
    queryKey: boardKeys.detail(boardId),
    queryFn: () => boardService.getBoard(boardId),
    enabled: !!boardId,
  });
};

// Create board mutation
export const useCreateBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBoardRequest) => boardService.createBoard(data),
    onSuccess: async (newBoard) => {
      await queryClient.invalidateQueries({ queryKey: boardKeys.list(projectId) });
      showToast("Board created successfully", "success");
      return newBoard;
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to create board",
        "error"
      );
    },
  });
};

// Update board mutation
export const useUpdateBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateBoardRequest) => boardService.updateBoard(data),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: boardKeys.detail(variables.id),
      });
      await queryClient.invalidateQueries({ queryKey: boardKeys.list(projectId) });
      showToast("Board updated successfully", "success");
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to update board",
        "error"
      );
    },
  });
};

// Delete board mutation
export const useDeleteBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (boardId: string) => boardService.deleteBoard(boardId),
    onSuccess: async (_, boardId) => {
      queryClient.removeQueries({ queryKey: boardKeys.detail(boardId) });
      await queryClient.invalidateQueries({ queryKey: boardKeys.list(projectId) });
      showToast("Board deleted successfully", "success");
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to delete board",
        "error"
      );
    },
  });
};

// Toggle favorite mutation
export const useToggleFavorite = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (boardId: string) => boardService.toggleFavorite(boardId),
    onSuccess: (favorite) => {
      queryClient.setQueryData<Board>(
        boardKeys.detail(favorite.id),
        (board) => board
          ? { ...board, isFavorite: favorite.isFavorite }
          : board,
      );
      queryClient.invalidateQueries({ queryKey: boardKeys.list(projectId) });
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to update favorite",
        "error"
      );
    },
  });
};
