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
// const ProjectsPage = lazyLoad(
//   () => import("@features/projects/pages/ProjectsPage")
// );
// const ProjectDetailPage = lazyLoad(
//   () => import("@features/projects/pages/ProjectDetailPage")
// );
// const BoardDetailPage = lazyLoad(
//   () => import("@features/boards/pages/BoardDetailPage")
// );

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
    // children: [
    //   {
    //     path: "",
    //     name: "Projects",
    //     element: <ProjectsPage />,
    //   },
    //   {
    //     path: ":projectId",
    //     name: "Project Detail",
    //     element: <ProjectDetailPage />,
    //   },
    // ],
  },
  {
    path: "/projects/:projectId/boards",
    name: "Board",
    auth: true,
    element: <MainLayout />,
    // children: [
    //   {
    //     path: ":boardId",
    //     name: "Board Detail",
    //     element: <BoardDetailPage />,
    //   },
    // ],
  },
  // {
  //   path: "*",
  //   element: <NotFoundPage />,
  // },
];
