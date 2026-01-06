export const ROUTES = {
  HOME: "/",
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
  PROJECTS: "/projects",
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  BOARD_DETAIL: (projectId: string, boardId: string) =>
    `/projects/${projectId}/boards/${boardId}`,
};
