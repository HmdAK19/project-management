import { useMutation } from "@tanstack/react-query";

import { moveTaskToSprint } from "@features/tasks/services";
import type { MoveTaskToSprintVariables } from "@features/tasks/types";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
  useSprintTaskInvalidation,
} from "./sprintTaskMutationUtils";

export const useMoveTaskToSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintTaskInvalidation(projectId);

  return useMutation({
    mutationFn: ({ taskId, sprintId }: MoveTaskToSprintVariables) =>
      moveTaskToSprint(taskId, sprintId),
    onSuccess: async () => {
      await invalidate();
      showToast("Task moved", "success");
    },
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to move task"),
        "error",
      ),
  });
};
