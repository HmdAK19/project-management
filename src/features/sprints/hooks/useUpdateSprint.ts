import { useMutation } from "@tanstack/react-query";

import { updateSprint } from "@features/sprints/services";
import type { Sprint, UpdateSprintPayload } from "@features/sprints/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useSprintMutation } from "./sprintMutationUtils";

export const useUpdateSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintMutation(projectId);

  return useMutation({
    mutationFn: updateSprint,
    onMutate: (variables) =>
      optimisticUpdate<Sprint[], UpdateSprintPayload, UpdateSprintPayload>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => input,
        updateCache: (sprints, input) =>
          sprints?.map((sprint) =>
            sprint.id === input.id
              ? { ...sprint, ...input, updatedAt: new Date().toISOString() }
              : sprint,
          ),
      }),
    onError: onError("Failed to update sprint"),
    onSuccess: onSuccess<Sprint, UpdateSprintPayload>(
      "Sprint updated successfully",
    ),
  });
};
