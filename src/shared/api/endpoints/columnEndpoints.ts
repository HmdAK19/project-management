export const columnEndpoints = {
  ROOT: (projectId: string, boardId: string) =>
    `/projects/${projectId}/boards/${boardId}/columns`,
  BY_ID: (projectId: string, boardId: string, columnId: string) =>
    `/projects/${projectId}/boards/${boardId}/columns/${columnId}`,
};
