export const columnKeys = {
  all: ["columns"] as const,
  lists: () => [...columnKeys.all, "list"] as const,
  list: (projectId: string, boardId: string) =>
    [...columnKeys.lists(), { projectId, boardId }] as const,
  details: () => [...columnKeys.all, "detail"] as const,
  detail: (columnId: string) =>
    [...columnKeys.details(), columnId] as const,
};
