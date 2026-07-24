import type { AxiosError } from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { createBoard, deleteBoard, getBoard, getBoards, toggleBoardFavorite, updateBoard } from "@features/boards/services";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import type {
  Board,
  BoardListResponse,
  CreateBoardRequest,
  UpdateBoardRequest,
} from "@features/boards/types";
import { useToast } from "@shared/hooks/useToast";

export const useBoards = (projectId: string) => {
  return useQuery({
    queryKey: boardKeys.list(projectId),
    queryFn: () => getBoards(projectId),
    enabled: !!projectId,
  });
};

export const useBoard = (boardId: string) => {
  return useQuery({
    queryKey: boardKeys.detail(boardId),
    queryFn: () => getBoard(boardId),
    enabled: !!boardId,
  });
};

export const useCreateBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = boardKeys.list(projectId);

  return useMutation({
    mutationFn: (data: CreateBoardRequest) => createBoard(data),
    onMutate: (data) =>
      optimisticUpdate<BoardListResponse, Board, CreateBoardRequest>({
        queryClient,
        queryKey,
        variables: data,
        buildOptimisticItem: (input) => {
          const now = new Date().toISOString();
          return {
            ...input,
            id: `optimistic-${crypto.randomUUID()}`,
            type: input.type ?? "kanban",
            columns: [],
            isFavorite: false,
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (response, board) =>
          response
            ? {
                ...response,
                boards: [...response.boards, board],
                total: response.total + 1,
              }
            : response,
      }),
    onSuccess: handleSuccess<{ id: string }, CreateBoardRequest>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () => showToast("Board created successfully", "success"),
      },
    ),
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        error.response?.data as string || "Failed to create board",
        "error"
      );
    },
  });
};

export const useUpdateBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = boardKeys.list(projectId);

  return useMutation({
    mutationFn: (data: UpdateBoardRequest) => updateBoard(data),
    onMutate: (variables) =>
      optimisticUpdate<
        BoardListResponse,
        UpdateBoardRequest,
        UpdateBoardRequest
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (response, data) =>
          response
            ? {
                ...response,
                boards: response.boards.map((board) =>
                  board.id === data.id
                    ? {
                        ...board,
                        ...data,
                        updatedAt: new Date().toISOString(),
                      }
                    : board,
                ),
              }
            : response,
      }),
    onSuccess: async (data, variables) => {
      await handleSuccess<void, UpdateBoardRequest>(queryClient, {
        invalidate: [queryKey, boardKeys.detail(variables.id)],
        after: () => showToast("Board updated successfully", "success"),
      })(data, variables);
    },
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        error.response?.data as string || "Failed to update board",
        "error"
      );
    },
  });
};

export const useDeleteBoard = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = boardKeys.list(projectId);

  return useMutation({
    mutationFn: (boardId: string) => deleteBoard(boardId),
    onMutate: (boardId) =>
      optimisticUpdate<BoardListResponse, string, string>({
        queryClient,
        queryKey,
        variables: boardId,
        buildOptimisticItem: (id) => id,
        updateCache: (response, deletedBoardId) =>
          response
            ? {
                ...response,
                boards: response.boards.filter(
                  (board) => board.id !== deletedBoardId,
                ),
                total: Math.max(0, response.total - 1),
              }
            : response,
      }),
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: (boardId) => {
        queryClient.removeQueries({ queryKey: boardKeys.detail(boardId) });
        showToast("Board deleted successfully", "success");
      },
    }),
    onError: (error: AxiosError, variables, context) => {
      rollback<BoardListResponse>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        error.response?.data as string || "Failed to delete board",
        "error"
      );
    },
  });
};

export const useToggleFavorite = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (boardId: string) => toggleBoardFavorite(boardId),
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
