import { Navigate } from "react-router-dom";

import { BoardWorkspaceSkeleton } from "@features/boards";
import type { ProjectPermission } from "@features/members";
import { ROUTES } from "@shared/constants";

import { MainLayout } from "../layouts";
import { lazyLoadPage } from "./lazyLoad";

export type AppRoute = {
  path: string;
  element?: React.ReactNode;
  titleKey?: string;
  auth?: boolean;
  guestOnly?: boolean;
  permission?: ProjectPermission;
  pendingFallback?: React.ReactNode;
  children?: AppRoute[];
};

const AuthPage = lazyLoadPage<object>(() =>
  import("@features/auth").then((module) => ({
    default: module.AuthPage,
  })),
);
const BoardWorkspacePage = lazyLoadPage<object>(
  () =>
    import("@features/boards").then((module) => ({
      default: module.BoardWorkspacePage,
    })),
  <BoardWorkspaceSkeleton />,
);
const SprintManagementPage = lazyLoadPage<object>(() =>
  import("@features/sprints").then((module) => ({
    default: module.SprintManagementPage,
  })),
);
const BacklogManagementPage = lazyLoadPage<object>(() =>
  import("@features/backlog").then((module) => ({
    default: module.BacklogManagementPage,
  })),
);
const ProjectListPage = lazyLoadPage<object>(() =>
  import("@features/projects").then((module) => ({
    default: module.ProjectListPage,
  })),
);
const TimelinePage = lazyLoadPage<object>(() =>
  import("@features/timeline").then((module) => ({
    default: module.TimelinePage,
  })),
);
const AllIssuesPage = lazyLoadPage<object>(() =>
  import("@features/issues").then((module) => ({
    default: module.AllIssuesPage,
  })),
);
const TeamMembersPage = lazyLoadPage<object>(() =>
  import("@features/members").then((module) => ({
    default: module.TeamMembersPage,
  })),
);
const ActivityLogsPage = lazyLoadPage<object>(() =>
  import("@features/activity").then((module) => ({
    default: module.ActivityLogsPage,
  })),
);
const DocumentsPage = lazyLoadPage<object>(() =>
  import("@features/documents").then((module) => ({
    default: module.DocumentsPage,
  })),
);
const DashboardPage = lazyLoadPage<object>(() =>
  import("@features/dashboard").then((module) => ({
    default: module.DashboardPage,
  })),
);
const AnalyticsPage = lazyLoadPage<object>(() =>
  import("@features/analytics").then((module) => ({
    default: module.AnalyticsPage,
  })),
);
const SettingsPage = lazyLoadPage<object>(() =>
  import("@features/settings").then((module) => ({
    default: module.SettingsPage,
  })),
);
const NotFoundPage = lazyLoadPage<object>(() =>
  import("./NotFoundPage").then((module) => ({
    default: module.NotFoundPage,
  })),
);

export const routes: AppRoute[] = [
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.PROJECTS} replace />,
  },
  {
    path: ROUTES.AUTH,
    guestOnly: true,
    titleKey: "metadata.pages.auth",
    element: <AuthPage />,
  },
  {
    path: ROUTES.PROJECTS,
    titleKey: "metadata.pages.projects",
    auth: true,
    element: <MainLayout />,
    children: [
      {
        path: ":projectId/dashboard",
        titleKey: "metadata.pages.dashboard",
        permission: "project.read",
        element: <DashboardPage />,
      },
      {
        path: ":projectId/analytics",
        titleKey: "metadata.pages.analytics",
        permission: "project.read",
        element: <AnalyticsPage />,
      },
      {
        path: ":projectId/settings",
        titleKey: "metadata.pages.settings",
        permission: "project.update",
        element: <SettingsPage />,
      },
      {
        path: "all",
        titleKey: "metadata.pages.projects",
        element: <ProjectListPage />,
      },
      {
        path: ":projectId/boards",
        titleKey: "metadata.pages.boards",
        permission: "project.read",
        pendingFallback: <BoardWorkspaceSkeleton />,
        element: <BoardWorkspacePage />,
      },
      {
        path: ":projectId/boards/:boardId",
        titleKey: "metadata.pages.boardWorkspace",
        permission: "project.read",
        pendingFallback: <BoardWorkspaceSkeleton />,
        element: <BoardWorkspacePage />,
      },
      {
        path: ":projectId/sprints",
        titleKey: "metadata.pages.sprints",
        permission: "project.read",
        element: <SprintManagementPage />,
      },
      {
        path: ":projectId/backlog",
        titleKey: "metadata.pages.backlog",
        permission: "project.read",
        element: <BacklogManagementPage />,
      },
      {
        path: ":projectId/timeline",
        titleKey: "metadata.pages.timeline",
        permission: "project.read",
        element: <TimelinePage />,
      },
      {
        path: ":projectId/issues",
        titleKey: "metadata.pages.issues",
        permission: "project.read",
        element: <AllIssuesPage />,
      },
      {
        path: ":projectId/members",
        titleKey: "metadata.pages.members",
        permission: "member.manage",
        element: <TeamMembersPage />,
      },
      {
        path: ":projectId/activity",
        titleKey: "metadata.pages.activity",
        permission: "activity.read",
        element: <ActivityLogsPage />,
      },
      {
        path: ":projectId/documents",
        titleKey: "metadata.pages.documents",
        permission: "project.read",
        element: <DocumentsPage />,
      },
    ],
  },
  {
    path: "*",
    titleKey: "metadata.pages.notFound",
    element: <NotFoundPage />,
  },
];
