import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { taskKeys } from "../api";
import { deleteSprintTask } from "../services";
import { getSprintTaskErrorMessage, sprintTaskMessage } from "./sprintTaskMutationUtils";

export const useDeleteSprintTask = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSprintTask,
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
      after: () => showToast(sprintTaskMessage("notifications.deleted"), "success"),
    }),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, sprintTaskMessage("notifications.deleteFailed")),
        "error",
      ),
  });
};
