export const columnEndpoints = {
  root: (projectId: string, boardId: string) =>
    `/projects/${projectId}/boards/${boardId}/columns`,
  byId: (projectId: string, boardId: string, columnId: string) =>
    `/projects/${projectId}/boards/${boardId}/columns/${columnId}`,
  move: (projectId: string, boardId: string, columnId: string) =>
    `/projects/${projectId}/boards/${boardId}/columns/${columnId}/move`,
} as const;
