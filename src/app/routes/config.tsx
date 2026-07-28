import { lazyLoad, lazyLoadPage } from "@app/routes/lazyLoad";
import { Navigate } from "react-router-dom";
import MainLayout from "@app/layouts/mainLayout/MainLayout";
import { ROUTES } from "@/shared/constants/routes";
import { BoardWorkspaceSkeleton } from "@features/boards/components/BoardWorkspaceSkeleton";
import type { ProjectPermission } from "@features/members/types";

export type AppRoute = {
  path: string;
  element?: React.ReactNode;
  titleKey?: string;
  auth?: boolean;
  permission?: ProjectPermission;
  pendingFallback?: React.ReactNode;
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
export const routes: AppRoute[] = [
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.PROJECTS} replace />,
  },
  {
    path: ROUTES.AUTH,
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
];
