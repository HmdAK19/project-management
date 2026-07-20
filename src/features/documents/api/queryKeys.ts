export const documentKeys = {
  all: ["documents"] as const,
  project: (projectId: string) => [...documentKeys.all, "project", projectId] as const,
};
