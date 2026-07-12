import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { boardService } from "@features/boards/services";
import type {
  Board,
  CreateBoardRequest,
  UpdateBoardRequest,
} from "@features/boards/types";
import type { AxiosError } from "axios";
import { useToast } from "@/shared/hooks/useToast";

const BOARD_KEYS = {
  all: ["boards"] as const,
  lists: () => [...BOARD_KEYS.all, "list"] as const,
  list: (projectId: string) => [...BOARD_KEYS.lists(), { projectId }] as const,
  details: () => [...BOARD_KEYS.all, "detail"] as const,
  detail: (boardId: string) => [...BOARD_KEYS.details(), boardId] as const,
};

// Get all boards for a project
export const useBoards = (projectId: string) => {
  return useQuery({
    queryKey: BOARD_KEYS.list(projectId),
    queryFn: () => boardService.getBoards(projectId),
    enabled: !!projectId,
  });
};

// Get single board with columns and tasks
export const useBoard = (boardId: string) => {
  return useQuery({
    queryKey: BOARD_KEYS.detail(boardId),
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
    onSuccess: (newBoard) => {
      queryClient.invalidateQueries({ queryKey: BOARD_KEYS.list(projectId) });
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
    onSuccess: (updatedBoard) => {
      queryClient.setQueryData<Board>(
        BOARD_KEYS.detail(updatedBoard.id),
        updatedBoard
      );
      queryClient.invalidateQueries({ queryKey: BOARD_KEYS.list(projectId) });
      showToast("Board updated successfully", "success");
      return updatedBoard;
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
    onSuccess: (_, boardId) => {
      queryClient.removeQueries({ queryKey: BOARD_KEYS.detail(boardId) });
      queryClient.invalidateQueries({ queryKey: BOARD_KEYS.list(projectId) });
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
    onSuccess: (updatedBoard) => {
      queryClient.setQueryData<Board>(
        BOARD_KEYS.detail(updatedBoard.id),
        updatedBoard
      );
      queryClient.invalidateQueries({ queryKey: BOARD_KEYS.list(projectId) });
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to update favorite",
        "error"
      );
    },
  });
};
