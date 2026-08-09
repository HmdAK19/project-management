import { useMutation } from "@tanstack/react-query";

import { optimisticUpdate } from "@shared/api/react-query";

import { createSprint } from "../services";
import type { Sprint, SprintPayload } from "../types";
import { sprintMessage, useSprintMutation } from "./sprintMutationUtils";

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
    onError: onError(sprintMessage("createFailed")),
    onSuccess: onSuccess<Sprint, SprintPayload>(sprintMessage("created")),
  });
};
