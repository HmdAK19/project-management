import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";

import { taskKeys } from "../api";
import { createSprintTask } from "../services";
import type { SprintTaskPayload } from "../types";
import { getSprintTaskErrorMessage } from "./sprintTaskMutationUtils";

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
