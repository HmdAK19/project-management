export const activityKeys = {
  all: ["activity"] as const,
  lists: () => [...activityKeys.all, "list"] as const,
  list: (projectId: string) =>
    [...activityKeys.lists(), { projectId }] as const,
  details: () => [...activityKeys.all, "detail"] as const,
  detail: (activityId: string) =>
    [...activityKeys.details(), activityId] as const,
};
