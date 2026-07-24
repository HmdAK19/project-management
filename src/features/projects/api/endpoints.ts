export const projectEndpoints = {
  root: "/projects",
  byId: (projectId: string) => `/projects/${projectId}`,
} as const;
