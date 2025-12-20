export const boardEndpoints = {
  ROOT: (projectId: string) => `/projects/${projectId}/boards`,
  BY_ID: (id: string) => `/boards/${id}`,
};
