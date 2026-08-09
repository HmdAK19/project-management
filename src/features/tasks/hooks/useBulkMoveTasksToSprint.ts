import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks";

import { taskKeys } from "../api";
import { bulkMoveTasksToSprint } from "../services";
import type { BulkMoveTasksToSprintVariables } from "../types";
import { getSprintTaskErrorMessage, sprintTaskMessage } from "./sprintTaskMutationUtils";

export const useBulkMoveTasksToSprint = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskIds, sprintId }: BulkMoveTasksToSprintVariables) =>
      bulkMoveTasksToSprint(projectId, taskIds, sprintId),
    onSuccess: handleSuccess<void, BulkMoveTasksToSprintVariables>(
      queryClient,
      {
        invalidate: [sprintKeys.list(projectId), taskKeys.backlog(projectId)],
        after: () => showToast(sprintTaskMessage("notifications.planned"), "success"),
      },
    ),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(error, sprintTaskMessage("notifications.planFailed")),
        "error",
      ),
  });
};
