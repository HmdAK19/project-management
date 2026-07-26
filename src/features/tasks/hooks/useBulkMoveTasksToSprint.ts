import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints/api";
import { taskKeys } from "@features/tasks/api";
import { bulkMoveTasksToSprint } from "@features/tasks/services";
import type { BulkMoveTasksToSprintVariables } from "@features/tasks/types";
import { handleSuccess } from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";
import {
  getSprintTaskErrorMessage,
} from "./sprintTaskMutationUtils";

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
        after: () => showToast("Selected tasks were planned", "success"),
      },
    ),
    onError: (error) =>
      showToast(
        getSprintTaskErrorMessage(
          error,
          "Failed to plan selected tasks",
        ),
        "error",
      ),
  });
};
