import { lazyLoad, lazyLoadPage } from "@app/routes/lazyLoad";
import { Navigate } from "react-router-dom";
import MainLayout from "@app/layouts/mainLayout/MainLayout";
import { ROUTES } from "@/shared/constants/routes";
import { BoardWorkspaceSkeleton } from "@features/boards/components/BoardWorkspaceSkeleton";
import type { ProjectPermission } from "@features/members/types";

export type AppRoute = {
  path: string;
  element?: React.ReactNode;
  name?: string;
  auth?: boolean;
  permission?: ProjectPermission;
  systemAdmin?: boolean;
  children?: AppRoute[];
};

const AuthPage = lazyLoad(() => import("@features/auth/pages/AuthPage"));
const BoardWorkspacePage = lazyLoadPage<object>(
  () =>
    import("@features/boards/pages/BoardWorkspacePage").then((module) => ({
      default: module.BoardWorkspacePage,
    })),
  <BoardWorkspaceSkeleton />,
);
const SprintManagementPage = lazyLoadPage<object>(() =>
  import("@features/sprints/pages/SprintManagementPage").then((module) => ({
    default: module.SprintManagementPage,
  }))
);
const BacklogManagementPage = lazyLoadPage<object>(() =>
  import("@features/backlog/pages/BacklogManagementPage").then((module) => ({ default: module.BacklogManagementPage }))
);
const ProjectListPage = lazyLoadPage<object>(
  () => import("@features/projects/pages/ProjectListPage")
);
const TimelinePage = lazyLoadPage<object>(() =>
  import("@features/timeline/pages/TimelinePage").then((module) => ({ default: module.TimelinePage }))
);
const AllIssuesPage = lazyLoadPage<object>(() =>
  import("@features/issues/pages/AllIssuesPage").then((module) => ({ default: module.AllIssuesPage }))
);
const TeamMembersPage = lazyLoadPage<object>(() =>
  import("@features/members/pages/TeamMembersPage").then((module) => ({ default: module.TeamMembersPage }))
);
const ActivityLogsPage = lazyLoadPage<object>(() =>
  import("@features/activity/pages/ActivityLogsPage").then((module) => ({ default: module.ActivityLogsPage }))
);
const DocumentsPage = lazyLoadPage<object>(() =>
  import("@features/documents/pages/DocumentsPage").then((module) => ({ default: module.DocumentsPage }))
);
const DashboardPage = lazyLoadPage<object>(() =>
  import("@features/dashboard/pages/DashboardPage").then((module) => ({ default: module.DashboardPage }))
);
const AnalyticsPage = lazyLoadPage<object>(() =>
  import("@features/analytics/pages/AnalyticsPage").then((module) => ({ default: module.AnalyticsPage }))
);
const SettingsPage = lazyLoadPage<object>(() =>
  import("@features/settings/pages/SettingsPage").then((module) => ({ default: module.SettingsPage }))
);
const UserAdministrationPage = lazyLoadPage<object>(() =>
  import("@features/users/pages/UserAdministrationPage").then((module) => ({
    default: module.UserAdministrationPage,
  }))
);

export const routes: AppRoute[] = [
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.PROJECTS} replace />,
  },
  {
    path: ROUTES.AUTH,
    name: "Auth",
    element: <AuthPage />,
  },
  {
    path: ROUTES.PROJECTS,
    name: "Projects",
    auth: true,
    element: <MainLayout />,
    children: [
      {
        path: ":projectId/dashboard",
        name: "Project dashboard",
        permission: "project.read",
        element: <DashboardPage />,
      },
      {
        path: ":projectId/analytics",
        name: "Project analytics",
        permission: "project.read",
        element: <AnalyticsPage />,
      },
      {
        path: ":projectId/settings",
        name: "Project settings",
        permission: "project.update",
        element: <SettingsPage />,
      },
      {
        path: "all",
        name: "Project management",
        element: <ProjectListPage />,
      },
      {
        path: "admin/users",
        name: "User administration",
        systemAdmin: true,
        element: <UserAdministrationPage />,
      },
      {
        path: ":projectId/boards",
        name: "Boards",
        permission: "project.read",
        element: <BoardWorkspacePage />,
      },
      {
        path: ":projectId/boards/:boardId",
        name: "Board Workspace",
        permission: "project.read",
        element: <BoardWorkspacePage />,
      },
      {
        path: ":projectId/sprints",
        name: "Sprint management",
        permission: "project.read",
        element: <SprintManagementPage />,
      },
      {
        path: ":projectId/backlog",
        name: "Backlog management",
        permission: "project.read",
        element: <BacklogManagementPage />,
      },
      {
        path: ":projectId/timeline",
        name: "Project timeline",
        permission: "project.read",
        element: <TimelinePage />,
      },
      {
        path: ":projectId/issues",
        name: "All issues",
        permission: "project.read",
        element: <AllIssuesPage />,
      },
      {
        path: ":projectId/members",
        name: "Team members",
        permission: "member.manage",
        element: <TeamMembersPage />,
      },
      {
        path: ":projectId/activity",
        name: "Activity logs",
        permission: "activity.read",
        element: <ActivityLogsPage />,
      },
      {
        path: ":projectId/documents",
        name: "Wiki, specs and documents",
        permission: "project.read",
        element: <DocumentsPage />,
      },
    ],
  },
];
