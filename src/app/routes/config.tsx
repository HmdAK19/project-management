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
const BoardDetailPage = lazyLoad<object>(() =>
  import("@features/boards/pages/BoardDetailPage").then((module) => ({ default: module.BoardDetailPage }))
);
const BoardListPage = lazyLoad<object>(() =>
  import("@features/boards/pages/BoardListPage").then((module) => ({ default: module.BoardListPage }))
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
        element: <BoardListPage />,
      },
    ],
  },
  {
    path: "/projects/:projectId/boards/:boardId",
    name: "Board Detail",
    auth: true,
    element: <BoardDetailPage />,
  },
];
