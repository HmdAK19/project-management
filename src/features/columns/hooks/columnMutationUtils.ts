import type { AxiosError } from "axios";
import { useQueryClient } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import type { Board } from "@features/boards/types";
import { columnKeys } from "@features/columns/api";
import { handleSuccess, rollback } from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";

const getColumnErrorMessage = (error: AxiosError, fallback: string) =>
  typeof error.response?.data === "string" ? error.response.data : fallback;

export const useColumnMutation = (projectId: string, boardId: string) => {
  const queryClient = useQueryClient();
  const queryKey = boardKeys.detail(boardId);
  const invalidate = [
    columnKeys.list(projectId, boardId),
    queryKey,
  ] as const;
  const { showToast } = useToast();

  const onError =
    (fallback: string) =>
    (error: AxiosError, variables: unknown, context: unknown) => {
      rollback<Board>(queryClient, queryKey)(error, variables, context);
      showToast(getColumnErrorMessage(error, fallback), "error");
    };

  const onSuccess = <TData, TVariables>(message?: string) =>
    handleSuccess<TData, TVariables>(queryClient, {
      invalidate,
      after: message ? () => showToast(message, "success") : undefined,
    });

  return { invalidate, onError, onSuccess, queryClient, queryKey, showToast };
};
