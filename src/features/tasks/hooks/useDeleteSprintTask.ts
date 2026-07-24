import { useMutation } from "@tanstack/react-query";

import { deleteSprintTask } from "@features/tasks/services";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
  useSprintTaskInvalidation,
} from "./sprintTaskMutationUtils";

export const useDeleteSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintTaskInvalidation(projectId);

  return useMutation({
    mutationFn: deleteSprintTask,
    onSuccess: async () => {
      await invalidate();
      showToast("Task deleted", "success");
    },
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to delete task"),
        "error",
      ),
  });
};
