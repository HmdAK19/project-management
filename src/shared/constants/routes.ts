export const ROUTES = {
  HOME: "/",
  AUTH: "/auth",
  DASHBOARD: "/dashboard",
  PROJECTS: "/projects",
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  PROJECT_DASHBOARD: (projectId: string) => `/projects/${projectId}/dashboard`,
  PROJECT_ANALYTICS: (projectId: string) => `/projects/${projectId}/analytics`,
  PROJECT_BOARDS: (projectId: string) => `/projects/${projectId}/boards`,
  PROJECT_SPRINTS: (projectId: string) => `/projects/${projectId}/sprints`,
  PROJECT_BACKLOG: (projectId: string) => `/projects/${projectId}/backlog`,
  PROJECT_TIMELINE: (projectId: string) => `/projects/${projectId}/timeline`,
  PROJECT_ISSUES: (projectId: string) => `/projects/${projectId}/issues`,
  PROJECT_MEMBERS: (projectId: string) => `/projects/${projectId}/members`,
  PROJECT_ACTIVITY: (projectId: string) => `/projects/${projectId}/activity`,
  PROJECT_DOCUMENTS: (projectId: string) => `/projects/${projectId}/documents`,
  BOARD_DETAIL: (projectId: string, boardId: string) =>
    `/projects/${projectId}/boards/${boardId}`,
};
