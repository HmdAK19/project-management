import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { taskKeys } from "../api";
import { moveTaskToSprint } from "../services";
import type { MoveTaskToSprintVariables } from "../types";
import { getSprintTaskErrorMessage, sprintTaskMessage } from "./sprintTaskMutationUtils";

export const useMoveTaskToSprint = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, sprintId }: MoveTaskToSprintVariables) =>
      moveTaskToSprint(taskId, sprintId),
    onSuccess: handleSuccess<void, MoveTaskToSprintVariables>(queryClient, {
      invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
      after: () => showToast(sprintTaskMessage("notifications.moved"), "success"),
    }),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, sprintTaskMessage("notifications.moveFailed")),
        "error",
      ),
  });
};
