export const boardEndpoints = {
  root: (projectId: string) => `/projects/${projectId}/boards`,
  byId: (boardId: string) => `/boards/${boardId}`,
  favorite: (boardId: string) => `/boards/${boardId}/favorite`,
} as const;
