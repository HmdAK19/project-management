export const taskEndpoints = {
  root: "/tasks",
  byId: (taskId: string) => `/tasks/${taskId}`,
  move: (taskId: string) => `/tasks/${taskId}/move`,
  assign: (taskId: string) => `/tasks/${taskId}/assign`,
};
