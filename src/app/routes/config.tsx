import { lazyLoad } from "@app/routes/lazyLoad";
import { Navigate } from "react-router-dom";
import MainLayout from "@app/layouts/mainLayout/MainLayout";
import { ROUTES } from "@/shared/constants/routes";

export type AppRoute = {
  path: string;
  element?: React.ReactNode;
  name?: string;
  auth?: boolean;
  roles?: Array<"admin" | "member">;
  children?: AppRoute[];
};

const AuthPage = lazyLoad(() => import("@features/auth/pages/AuthPage"));
const BoardWorkspacePage = lazyLoad<object>(() =>
  import("@features/boards/pages/BoardWorkspacePage").then((module) => ({ default: module.BoardWorkspacePage }))
);
const SprintManagementPage = lazyLoad<object>(() =>
  import("@features/sprints/pages/SprintManagementPage").then((module) => ({
    default: module.SprintManagementPage,
  }))
);
const ProjectListPage = lazyLoad<object>(
  () => import("@features/projects/pages/ProjectListPage")
);

export const routes: AppRoute[] = [
  {
    path: ROUTES.HOME,
    element: <Navigate to="/auth" replace />,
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
        path: "",
        name: "Project management",
        element: <ProjectListPage />,
      },
      {
        path: ":projectId/boards",
        name: "Boards",
        element: <BoardWorkspacePage />,
      },
      {
        path: ":projectId/boards/:boardId",
        name: "Board Workspace",
        element: <BoardWorkspacePage />,
      },
      {
        path: ":projectId/sprints",
        name: "Sprint management",
        element: <SprintManagementPage />,
      },
    ],
  },
];
