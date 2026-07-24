export const sprintEndpoints = {
  root: "/sprints",
  byId: (sprintId: string) => `/sprints/${sprintId}`,
  status: (sprintId: string) => `/sprints/${sprintId}/status`,
  complete: (sprintId: string) => `/sprints/${sprintId}/complete`,
} as const;
