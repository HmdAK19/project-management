export const taskKeys = {
  all: ["tasks"] as const,
  lists: () => [...taskKeys.all, "list"] as const,
  list: (projectId: string, boardId: string, columnId: string) =>
    [...taskKeys.lists(), { projectId, boardId, columnId }] as const,
  backlog: (projectId: string) =>
    [...taskKeys.lists(), "backlog", { projectId }] as const,
  details: () => [...taskKeys.all, "detail"] as const,
  detail: (taskId: string) =>
    [...taskKeys.details(), taskId] as const,
};
