import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@shared/hooks/useToast";
import { sprintKeys } from "@features/sprints/api/queryKeys";
import { sprintService } from "@features/sprints/services";
import type {
  CompleteSprintPayload,
  SprintPayload,
  UpdateSprintPayload,
} from "@features/sprints/types";

const getMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

const useSprintMutation = (projectId: string) => {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({
    queryKey: sprintKeys.list(projectId),
  });
};

export const useSprints = (projectId: string) =>
  useQuery({
    queryKey: sprintKeys.list(projectId),
    queryFn: () => sprintService.list(projectId),
    enabled: Boolean(projectId),
  });

export const useCreateSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintMutation(projectId);
  return useMutation({
    mutationFn: (payload: SprintPayload) => sprintService.create(payload),
    onSuccess: async () => {
      await invalidate();
      showToast("Sprint created successfully", "success");
    },
    onError: (error) => showToast(getMessage(error, "Failed to create sprint"), "error"),
  });
};

export const useUpdateSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintMutation(projectId);
  return useMutation({
    mutationFn: (payload: UpdateSprintPayload) => sprintService.update(payload),
    onSuccess: async () => {
      await invalidate();
      showToast("Sprint updated successfully", "success");
    },
    onError: (error) => showToast(getMessage(error, "Failed to update sprint"), "error"),
  });
};

export const useStartSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintMutation(projectId);
  return useMutation({
    mutationFn: sprintService.start,
    onSuccess: async () => {
      await invalidate();
      showToast("Sprint started", "success");
    },
    onError: (error) => showToast(getMessage(error, "Failed to start sprint"), "error"),
  });
};

export const useCompleteSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintMutation(projectId);
  return useMutation({
    mutationFn: (payload: CompleteSprintPayload) => sprintService.complete(payload),
    onSuccess: async () => {
      await invalidate();
      showToast("Sprint completed", "success");
    },
    onError: (error) => showToast(getMessage(error, "Failed to complete sprint"), "error"),
  });
};

export const useDeleteSprint = (projectId: string) => {
  const { showToast } = useToast();
  const invalidate = useSprintMutation(projectId);
  return useMutation({
    mutationFn: sprintService.delete,
    onSuccess: async () => {
      await invalidate();
      showToast("Sprint deleted", "success");
    },
    onError: (error) => showToast(getMessage(error, "Failed to delete sprint"), "error"),
  });
};
