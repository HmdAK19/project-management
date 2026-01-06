export const taskEndpoints = {
  ROOT: (projectId: string, boardId: string, columnId: string) =>
    `/projects/${projectId}/boards/${boardId}/columns/${columnId}/tasks`,
  BY_ID: (
    projectId: string,
    boardId: string,
    columnId: string,
    taskId: string
  ) =>
    `/projects/${projectId}/boards/${boardId}/columns/${columnId}/tasks/${taskId}`,
};
