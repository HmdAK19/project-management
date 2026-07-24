import type { AxiosError } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { boardKeys } from "@features/boards/api";
import type { Board } from "@features/boards/types";
import { columnKeys } from "@features/columns/api";
import { createColumn, deleteColumn, getColumns, moveColumn, updateColumn } from "@features/columns/services";
import type {
  Column,
  CreateColumnRequest,
  MoveColumnRequest,
  UpdateColumnRequest,
} from "@features/columns/types";

const getErrorMessage = (error: AxiosError, fallback: string) =>
  typeof error.response?.data === "string" ? error.response.data : fallback;

const useColumnCache = (projectId: string, boardId: string) => {
  const queryClient = useQueryClient();
  const queryKey = boardKeys.detail(boardId);
  const invalidate = [
    columnKeys.list(projectId, boardId),
    queryKey,
  ] as const;

  return { invalidate, queryClient, queryKey };
};

export const useColumns = (projectId: string, boardId: string) =>
  useQuery({
    queryKey: columnKeys.list(projectId, boardId),
    queryFn: () => getColumns(projectId, boardId),
    enabled: Boolean(projectId && boardId),
  });

export const useCreateColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } =
    useColumnCache(projectId, boardId);

  return useMutation({
    mutationFn: (data: CreateColumnRequest) => createColumn(data),
    onMutate: (data) =>
      optimisticUpdate<Board, Column, CreateColumnRequest>({
        queryClient,
        queryKey,
        variables: data,
        buildOptimisticItem: (input) => {
          const now = new Date().toISOString();
          return {
            ...input,
            id: `optimistic-${crypto.randomUUID()}`,
            status: "todo",
            order:
              queryClient.getQueryData<Board>(queryKey)?.columns.length ?? 0,
            tasks: [],
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (board, column) =>
          board
            ? { ...board, columns: [...board.columns, column] }
            : board,
      }),
    onSuccess: handleSuccess<Column, CreateColumnRequest>(queryClient, {
      invalidate,
      after: () => showToast("Column created successfully", "success"),
    }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getErrorMessage(error, "Failed to create column"), "error");
    },
  });
};

export const useUpdateColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } =
    useColumnCache(projectId, boardId);

  return useMutation({
    mutationFn: (data: UpdateColumnRequest) => updateColumn(data),
    onMutate: (variables) =>
      optimisticUpdate<
        Board,
        UpdateColumnRequest,
        UpdateColumnRequest
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (board, data) =>
          board
            ? {
                ...board,
                columns: board.columns.map((column) =>
                  column.id === data.id
                    ? {
                        ...column,
                        ...data,
                        updatedAt: new Date().toISOString(),
                      }
                    : column,
                ),
              }
            : board,
      }),
    onSuccess: async (column, variables) => {
      queryClient.setQueryData<Column>(columnKeys.detail(column.id), column);
      await handleSuccess<Column, UpdateColumnRequest>(queryClient, {
        invalidate,
        after: () => showToast("Column updated successfully", "success"),
      })(column, variables);
    },
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getErrorMessage(error, "Failed to update column"), "error");
    },
  });
};

export const useDeleteColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } =
    useColumnCache(projectId, boardId);

  return useMutation({
    mutationFn: (columnId: string) =>
      deleteColumn(projectId, boardId, columnId),
    onMutate: (columnId) =>
      optimisticUpdate<Board, string, string>({
        queryClient,
        queryKey,
        variables: columnId,
        buildOptimisticItem: (id) => id,
        updateCache: (board, deletedColumnId) =>
          board
            ? {
                ...board,
                columns: board.columns.filter(
                  (column) => column.id !== deletedColumnId,
                ),
              }
            : board,
      }),
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate,
      after: () => showToast("Column deleted successfully", "success"),
    }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getErrorMessage(error, "Failed to delete column"), "error");
    },
  });
};

export const useMoveColumn = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const { invalidate, queryClient, queryKey } =
    useColumnCache(projectId, boardId);

  return useMutation({
    mutationFn: (data: MoveColumnRequest) => moveColumn(data),
    onMutate: (variables) =>
      optimisticUpdate<Board, MoveColumnRequest, MoveColumnRequest>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (board, data) => {
          if (!board) return board;
          const next = [...board.columns];
          const [moved] = next.splice(data.sourceIndex, 1);
          if (!moved) return board;
          next.splice(data.destinationIndex, 0, moved);
          return {
            ...board,
            columns: next.map((column, order) => ({ ...column, order })),
          };
        },
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getErrorMessage(error, "Failed to move column"), "error");
    },
    onSuccess: handleSuccess<Column[], MoveColumnRequest>(queryClient, {
      invalidate,
    }),
  });
};
