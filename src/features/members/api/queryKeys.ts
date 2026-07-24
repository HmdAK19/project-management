export const memberKeys = {
  all: ["members"] as const,
  lists: () => [...memberKeys.all, "list"] as const,
  list: (projectId: string) =>
    [...memberKeys.lists(), { projectId }] as const,
  available: (projectId: string) =>
    [...memberKeys.all, "available", { projectId }] as const,
  details: () => [...memberKeys.all, "detail"] as const,
  detail: (memberId: string) =>
    [...memberKeys.details(), memberId] as const,
};
