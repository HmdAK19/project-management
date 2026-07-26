import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints/api";
import { taskKeys } from "@features/tasks/api";
import { createSprintTask } from "@features/tasks/services";
import type { SprintTaskPayload } from "@features/tasks/types";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
} from "./sprintTaskMutationUtils";

export const useCreateSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SprintTaskPayload) => createSprintTask(payload),
    onSuccess: handleSuccess<void, SprintTaskPayload>(queryClient, {
      invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
      after: () => showToast("Task added to sprint", "success"),
    }),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, "Failed to create task"),
        "error",
      ),
  });
};
