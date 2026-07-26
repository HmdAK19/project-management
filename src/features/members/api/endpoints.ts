export const memberEndpoints = {
  root: (projectId: string) => `/projects/${projectId}/members`,
  byId: (projectId: string, memberId: string) =>
    `/projects/${projectId}/members/${memberId}`,
  available: (projectId: string) =>
    `/projects/${projectId}/members/available`,
  me: (projectId: string) => `/projects/${projectId}/members/me`,
  transferOwnership: (projectId: string, memberId: string) =>
    `/projects/${projectId}/members/${memberId}/transfer-ownership`,
} as const;
