import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints/api";
import { taskKeys } from "@features/tasks/api";
import { deleteSprintTask } from "@features/tasks/services";
import { useToast } from "@shared/hooks/useToast";
import { handleSuccess } from "@shared/api/react-query";
import {
  getSprintTaskErrorMessage,
} from "./sprintTaskMutationUtils";

export const useDeleteSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSprintTask,
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
      after: () => showToast("Task deleted", "success"),
    }),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to delete task"),
        "error",
      ),
  });
};
