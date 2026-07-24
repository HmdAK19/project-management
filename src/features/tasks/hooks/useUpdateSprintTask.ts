import { useMutation } from "@tanstack/react-query";

import { updateSprintTask } from "@features/tasks/services";
import type { UpdateSprintTaskPayload } from "@features/tasks/types";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
  useSprintTaskInvalidation,
} from "./sprintTaskMutationUtils";

export const useUpdateSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintTaskInvalidation(projectId);

  return useMutation({
    mutationFn: (payload: UpdateSprintTaskPayload) =>
      updateSprintTask(payload),
    onSuccess: async () => {
      await invalidate();
      showToast("Task updated", "success");
    },
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to update task"),
        "error",
      ),
  });
};
