import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { boardKeys } from "@features/boards";
import { columnKeys } from "@features/columns";
import { sprintKeys } from "@features/sprints";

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
