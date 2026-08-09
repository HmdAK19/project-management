import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { NAMESPACES } from "@app/i18n";
import { boardKeys } from "@features/boards";
import type { Board } from "@features/boards";
import { handleSuccess, rollback } from "@shared/api/react-query";
import { useToast } from "@shared/hooks";
import { translate } from "@shared/utils";

import { columnKeys } from "../api";

const getColumnErrorMessage = (error: AxiosError, fallback: string) =>
  typeof error.response?.data === "string" ? error.response.data : fallback;

export const columnMessage = (key: string) =>
  translate(NAMESPACES.column, `notifications.${key}`);

export const useColumnMutation = (projectId: string, boardId: string) => {
  const queryClient = useQueryClient();
  const queryKey = boardKeys.detail(boardId);
  const invalidate = [columnKeys.list(projectId, boardId), queryKey] as const;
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
