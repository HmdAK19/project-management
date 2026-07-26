import { useMutation } from "@tanstack/react-query";

import { createSprint } from "@features/sprints/services";
import type { Sprint, SprintPayload } from "@features/sprints/types";
import { optimisticUpdate } from "@shared/api/react-query";
import { useSprintMutation } from "./sprintMutationUtils";

export const useCreateSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintMutation(projectId);

  return useMutation({
    mutationFn: createSprint,
    onMutate: (variables) =>
      optimisticUpdate<Sprint[], Sprint, SprintPayload>({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (input) => {
          const now = new Date().toISOString();
          return {
            ...input,
            id: `optimistic-${crypto.randomUUID()}`,
            status: "future",
            tasks: [],
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (sprints, sprint) =>
          sprints ? [...sprints, sprint] : sprints,
      }),
    onError: onError("Failed to create sprint"),
    onSuccess: onSuccess<Sprint, SprintPayload>("Sprint created successfully"),
  });
};
