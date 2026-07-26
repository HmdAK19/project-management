import type { AxiosError } from "axios";
import { useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { columnKeys } from "@features/columns/api";
import { sprintKeys } from "@features/sprints/api";

export const getTaskErrorMessage = (error: AxiosError, fallback: string) =>
  typeof error.response?.data === "string" ? error.response.data : fallback;

export const useTaskCache = (projectId: string, boardId: string) => {
  const queryClient = useQueryClient();
  const queryKey = boardKeys.detail(boardId);
  const invalidate = [
    columnKeys.list(projectId, boardId),
    queryKey,
    sprintKeys.list(projectId),
  ] as const;

  return { invalidate, queryClient, queryKey };
};
