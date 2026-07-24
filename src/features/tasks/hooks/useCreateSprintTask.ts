import { useMutation } from "@tanstack/react-query";

import { createSprintTask } from "@features/tasks/services";
import type { SprintTaskPayload } from "@features/tasks/types";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
  useSprintTaskInvalidation,
} from "./sprintTaskMutationUtils";

export const useCreateSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintTaskInvalidation(projectId);

  return useMutation({
    mutationFn: (payload: SprintTaskPayload) => createSprintTask(payload),
    onSuccess: async () => {
      await invalidate();
      showToast("Task added to sprint", "success");
    },
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to create task"),
        "error",
      ),
  });
};
