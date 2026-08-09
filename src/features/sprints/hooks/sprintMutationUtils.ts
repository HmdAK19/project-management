import { useQueryClient } from "@tanstack/react-query";

import { NAMESPACES } from "@app/i18n";
import { handleSuccess, rollback } from "@shared/api/react-query";
import { useToast } from "@shared/hooks";
import { translate } from "@shared/utils";

import { sprintKeys } from "../api";
import type { Sprint } from "../types";

export const getSprintErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const sprintMessage = (key: string) =>
  translate(NAMESPACES.sprints, `notifications.${key}`);

export const useSprintMutation = (projectId: string) => {
  const queryClient = useQueryClient();
  const queryKey = sprintKeys.list(projectId);
  const { showToast } = useToast();

  const onError =
    (fallback: string) =>
    (error: unknown, variables: unknown, context: unknown) => {
      rollback<Sprint[]>(queryClient, queryKey)(error, variables, context);
      showToast(getSprintErrorMessage(error, fallback), "error");
    };

  const onSuccess = <TData, TVariables>(message: string) =>
    handleSuccess<TData, TVariables>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast(message, "success"),
    });

  return { onError, onSuccess, queryClient, queryKey };
};
