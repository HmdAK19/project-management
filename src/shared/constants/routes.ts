export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  PROJECTS: "/dashboard/projects",
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  API: {
    USERS: "api/users",
    PROJECTS: "/api/projects",
    PROJECT_BY_ID: (projectId: number) => `/api/projects/${projectId}`,
    BOARD_BY_ID: (boardId: number) => `/api/projects/${boardId}/board`,
  },
};
