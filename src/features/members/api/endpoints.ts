export const memberEndpoints = {
  root: (projectId: string) => `/projects/${projectId}/members`,
  byId: (projectId: string, memberId: string) =>
    `/projects/${projectId}/members/${memberId}`,
} as const;
