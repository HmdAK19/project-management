export const sprintKeys = {
  all: ["sprints"] as const,
  list: (projectId: string) => [...sprintKeys.all, "list", projectId] as const,
  detail: (sprintId: string) => [...sprintKeys.all, "detail", sprintId] as const,
};
