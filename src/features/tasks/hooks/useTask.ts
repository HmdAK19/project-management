import type { AxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { boardKeys } from "@features/boards/api";
import type { Board } from "@features/boards/types";
import { columnKeys } from "@features/columns/api";
import { reorderBoardTasks } from "@features/tasks/domain/reorderBoardTasks";
import {
  assignTask,
  createTask,
  deleteTask,
  moveTask,
  updateTask,
} from "@features/tasks/services";
import { sprintKeys } from "@features/sprints/api";
import type {
  CreateTaskRequest,
  MoveTaskRequest,
  UpdateTaskRequest,
} from "@features/tasks/types";

const getErrorMessage = (error: AxiosError, fallback: string) =>
  typeof error.response?.data === "string" ? error.response.data : fallback;

const useTaskInvalidation = (projectId: string, boardId: string) => {
  const queryClient = useQueryClient();

  return () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: columnKeys.list(projectId, boardId),
      }),
      queryClient.invalidateQueries({ queryKey: boardKeys.detail(boardId) }),
      queryClient.invalidateQueries({ queryKey: sprintKeys.list(projectId) }),
    ]);
};

export const useCreateTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useTaskInvalidation(projectId, boardId);

  return useMutation({
    mutationFn: (data: CreateTaskRequest) => createTask(data),
    onSuccess: async () => {
      await invalidate();
      showToast("Task created successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to create task"), "error"),
  });
};

export const useUpdateTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useTaskInvalidation(projectId, boardId);

  return useMutation({
    mutationFn: (data: UpdateTaskRequest) => updateTask(data),
    onSuccess: async () => {
      await invalidate();
      showToast("Task updated successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to update task"), "error"),
  });
};

export const useDeleteTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useTaskInvalidation(projectId, boardId);

  return useMutation({
    mutationFn: ({ columnId, taskId }: { columnId: string; taskId: string }) =>
      deleteTask(projectId, boardId, columnId, taskId),
    onSuccess: async () => {
      await invalidate();
      showToast("Task deleted successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to delete task"), "error"),
  });
};

export const useMoveTask = (_projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const detailKey = boardKeys.detail(boardId);

  return useMutation({
    mutationFn: (data: MoveTaskRequest) => moveTask(data),
    onMutate: (data) =>
      optimisticUpdate<Board, MoveTaskRequest, MoveTaskRequest>({
        queryClient,
        queryKey: detailKey,
        variables: data,
        buildOptimisticItem: (variables) => variables,
        updateCache: (board, variables) =>
          board ? reorderBoardTasks(board, variables) : board,
      }),
    onError: (error: AxiosError, variables, context) => {
      rollback<Board>(queryClient, detailKey)(error, variables, context);
      showToast(getErrorMessage(error, "Failed to move task"), "error");
    },
    onSuccess: handleSuccess<void, MoveTaskRequest>(queryClient, {
      invalidate: [detailKey],
    }),
  });
};

export const useAssignTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const invalidate = useTaskInvalidation(projectId, boardId);

  return useMutation({
    mutationFn: ({
      columnId,
      taskId,
      assigneeId,
    }: {
      columnId: string;
      taskId: string;
      assigneeId: string | null;
    }) => assignTask(projectId, boardId, columnId, taskId, assigneeId),
    onSuccess: async () => {
      await invalidate();
      showToast("Task assigned successfully", "success");
    },
    onError: (error: AxiosError) =>
      showToast(getErrorMessage(error, "Failed to assign task"), "error"),
  });
};
