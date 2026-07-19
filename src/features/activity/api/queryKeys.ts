export const activityKeys = {
  all: ["activity"] as const,
  project: (projectId: string) => ["activity", "project", projectId] as const,
};
