import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints/api";
import { taskKeys } from "@features/tasks/api";
import { moveTaskToSprint } from "@features/tasks/services";
import type { MoveTaskToSprintVariables } from "@features/tasks/types";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
} from "./sprintTaskMutationUtils";

export const useMoveTaskToSprint = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, sprintId }: MoveTaskToSprintVariables) =>
      moveTaskToSprint(taskId, sprintId),
    onSuccess: handleSuccess<void, MoveTaskToSprintVariables>(queryClient, {
      invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
      after: () => showToast("Task moved", "success"),
    }),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to move task"),
        "error",
      ),
  });
};
