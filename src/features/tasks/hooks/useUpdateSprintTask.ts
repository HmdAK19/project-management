import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { taskKeys } from "../api";
import { updateSprintTask } from "../services";
import type { UpdateSprintTaskPayload } from "../types";
import { getSprintTaskErrorMessage, sprintTaskMessage } from "./sprintTaskMutationUtils";

export const useUpdateSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateSprintTaskPayload) => updateSprintTask(payload),
    onSuccess: handleSuccess<void, UpdateSprintTaskPayload>(queryClient, {
      invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
      after: () => showToast(sprintTaskMessage("notifications.updated"), "success"),
    }),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, sprintTaskMessage("notifications.updateFailed")),
        "error",
      ),
  });
};
