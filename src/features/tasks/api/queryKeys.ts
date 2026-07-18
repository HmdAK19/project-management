export const taskKeys = {
  all: ["tasks"] as const,
  lists: () => [...taskKeys.all, "list"] as const,
  list: (projectId: string, boardId: string, columnId: string) =>
    [...taskKeys.lists(), { projectId, boardId, columnId }] as const,
};
