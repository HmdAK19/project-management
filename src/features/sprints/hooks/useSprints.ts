import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@shared/hooks/useToast";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { sprintKeys } from "@features/sprints/api";
import {
  completeSprint,
  createSprint,
  deleteSprint,
  getSprints,
  startSprint,
  updateSprint,
} from "@features/sprints/services";
import type {
  CompleteSprintPayload,
  Sprint,
  SprintPayload,
  UpdateSprintPayload,
} from "@features/sprints/types";

const getMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

const useSprintCache = (projectId: string) => {
  const queryClient = useQueryClient();
  const queryKey = sprintKeys.list(projectId);
  const { showToast } = useToast();

  const onError = (fallback: string) =>
    (error: unknown, variables: unknown, context: unknown) => {
      rollback<Sprint[]>(queryClient, queryKey)(error, variables, context);
      showToast(getMessage(error, fallback), "error");
    };

  const onSuccess = <TData, TVariables>(message: string) =>
    handleSuccess<TData, TVariables>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast(message, "success"),
    });

  return { onError, onSuccess, queryClient, queryKey };
};

export const useSprints = (projectId: string) =>
  useQuery({
    queryKey: sprintKeys.list(projectId),
    queryFn: () => getSprints(projectId),
    enabled: Boolean(projectId),
  });

export const useCreateSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintCache(projectId);

  return useMutation({
    mutationFn: (payload: SprintPayload) => createSprint(payload),
    onMutate: (payload) =>
      optimisticUpdate<Sprint[], Sprint, SprintPayload>({
        queryClient,
        queryKey,
        variables: payload,
        buildOptimisticItem: (data) => {
          const now = new Date().toISOString();
          return {
            ...data,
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
    onSuccess: onSuccess<Sprint, SprintPayload>(
      "Sprint created successfully",
    ),
  });
};

export const useUpdateSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintCache(projectId);

  return useMutation({
    mutationFn: (payload: UpdateSprintPayload) => updateSprint(payload),
    onMutate: (payload) =>
      optimisticUpdate<Sprint[], UpdateSprintPayload, UpdateSprintPayload>({
        queryClient,
        queryKey,
        variables: payload,
        buildOptimisticItem: (data) => data,
        updateCache: (sprints, data) =>
          sprints?.map((sprint) =>
            sprint.id === data.id
              ? { ...sprint, ...data, updatedAt: new Date().toISOString() }
              : sprint,
          ),
      }),
    onError: onError("Failed to update sprint"),
    onSuccess: onSuccess<Sprint, UpdateSprintPayload>(
      "Sprint updated successfully",
    ),
  });
};

export const useStartSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintCache(projectId);

  return useMutation({
    mutationFn: startSprint,
    onMutate: (sprintId) =>
      optimisticUpdate<Sprint[], string, string>({
        queryClient,
        queryKey,
        variables: sprintId,
        buildOptimisticItem: (id) => id,
        updateCache: (sprints, activeSprintId) =>
          sprints?.map((sprint) => ({
            ...sprint,
            status: sprint.id === activeSprintId
              ? "active"
              : sprint.status === "active"
                ? "future"
                : sprint.status,
          })),
      }),
    onError: onError("Failed to start sprint"),
    onSuccess: onSuccess<void, string>("Sprint started"),
  });
};

export const useCompleteSprint = (projectId: string) => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const queryKey = sprintKeys.list(projectId);

  return useMutation({
    mutationFn: (payload: CompleteSprintPayload) => completeSprint(payload),
    onSuccess: handleSuccess<void, CompleteSprintPayload>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Sprint completed", "success"),
    }),
    onError: (error) => showToast(getMessage(error, "Failed to complete sprint"), "error"),
  });
};

export const useDeleteSprint = (projectId: string) => {
  const { onError, onSuccess, queryClient, queryKey } =
    useSprintCache(projectId);

  return useMutation({
    mutationFn: deleteSprint,
    onMutate: (sprintId) =>
      optimisticUpdate<Sprint[], string, string>({
        queryClient,
        queryKey,
        variables: sprintId,
        buildOptimisticItem: (id) => id,
        updateCache: (sprints, deletedSprintId) =>
          sprints?.filter((sprint) => sprint.id !== deletedSprintId),
      }),
    onError: onError("Failed to delete sprint"),
    onSuccess: onSuccess<void, string>("Sprint deleted"),
  });
};
