import { useMutation } from "@tanstack/react-query";

import { optimisticUpdate } from "@shared/api/react-query";

import { updateSprint } from "../services";
import type { Sprint, UpdateSprintPayload } from "../types";
import { sprintMessage, useSprintMutation } from "./sprintMutationUtils";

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
    onError: onError(sprintMessage("updateFailed")),
    onSuccess: onSuccess<Sprint, UpdateSprintPayload>(sprintMessage("updated")),
  });
};
