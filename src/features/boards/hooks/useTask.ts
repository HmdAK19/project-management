import { useMutation, useQueryClient } from "@tanstack/react-query";
import { taskService } from "@features/boards/services";
import type {
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  MoveTaskRequest,
} from "@features/boards/types";
import type { AxiosError } from "axios";
import { useToast } from "@/shared/hooks/useToast";
import type { Board } from "@features/boards/types";

const TASK_KEYS = {
  all: ["tasks"] as const,
  lists: () => [...TASK_KEYS.all, "list"] as const,
  list: (projectId: string, boardId: string, columnId: string) =>
    [...TASK_KEYS.lists(), { projectId, boardId, columnId }] as const,
};

// Create task mutation
export const useCreateTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTaskRequest) => taskService.createTask(data),
    onSuccess: (newTask) => {
      // Invalidate columns list to refetch
      queryClient.invalidateQueries({
        queryKey: ["columns", "list", projectId, boardId],
      });
      // Invalidate board detail to get updated columns with tasks
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Task created successfully", "success");
      return newTask;
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to create task",
        "error"
      );
    },
  });
};

// Update task mutation
export const useUpdateTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTaskRequest) => taskService.updateTask(data),
    onSuccess: (updatedTask) => {
      queryClient.invalidateQueries({
        queryKey: ["columns", "list", projectId, boardId],
      });
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Task updated successfully", "success");
      return updatedTask;
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to update task",
        "error"
      );
    },
  });
};

// Delete task mutation
export const useDeleteTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      columnId,
      taskId,
    }: {
      columnId: string;
      taskId: string;
    }) => taskService.deleteTask(projectId, boardId, columnId, taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["columns", "list", projectId, boardId],
      });
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Task deleted successfully", "success");
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to delete task",
        "error"
      );
    },
  });
};

// Move task mutation (drag and drop)
export const useMoveTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MoveTaskRequest) => taskService.moveTask(data),
    onMutate: async (data) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({
        queryKey: ["boards", "detail", boardId],
      });

      // Snapshot the previous value
      const previousBoard = queryClient.getQueryData<Board>([
        "boards",
        "detail",
        boardId,
      ]);

      // Optimistically update the board
      if (previousBoard) {
        const updatedColumns = previousBoard.columns.map((column) => {
          if (column.id === data.sourceColumnId) {
            // Remove task from source column
            const newTasks = [...column.tasks];
            const [removedTask] = newTasks.splice(data.sourceIndex, 1);
            return { ...column, tasks: newTasks };
          }
          if (column.id === data.destinationColumnId) {
            // Add task to destination column
            const newTasks = [...column.tasks];
            newTasks.splice(data.destinationIndex, 0, {
              ...previousBoard.columns
                .find((c) => c.id === data.sourceColumnId)
                ?.tasks.find((t) => t.id === data.taskId)!,
              columnId: data.destinationColumnId,
            });
            return { ...column, tasks: newTasks };
          }
          return column;
        });

        queryClient.setQueryData<Board>(["boards", "detail", boardId], {
          ...previousBoard,
          columns: updatedColumns,
        });
      }

      return { previousBoard };
    },
    onError: (error: AxiosError, _, context) => {
      // Rollback on error
      if (context?.previousBoard) {
        queryClient.setQueryData<Board>(
          ["boards", "detail", boardId],
          context.previousBoard
        );
      }
      showToast(
        error.response?.data as string || "Failed to move task",
        "error"
      );
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
    },
  });
};

// Assign task mutation
export const useAssignTask = (projectId: string, boardId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      columnId,
      taskId,
      assigneeId,
    }: {
      columnId: string;
      taskId: string;
      assigneeId: string | null;
    }) => taskService.assignTask(projectId, boardId, columnId, taskId, assigneeId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["columns", "list", projectId, boardId],
      });
      queryClient.invalidateQueries({
        queryKey: ["boards", "detail", boardId],
      });
      showToast("Task assigned successfully", "success");
    },
    onError: (error: AxiosError) => {
      showToast(
        error.response?.data as string || "Failed to assign task",
        "error"
      );
    },
  });
};
