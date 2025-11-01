import { lazyLoad } from "@app/routes/lazyLoad";
import { Navigate } from "react-router-dom";
import MainLayout from "@app/layouts/mainLayout/MainLayout";

export type AppRoute = {
  path: string;
  element?: React.ReactNode;
  name?: string;
  auth?: boolean;
  roles?: Array<"admin" | "member">;
  children?: AppRoute[];
};

const AuthPage = lazyLoad(() => import("@features/auth/pages/AuthPage"));
const ProjectsPage = lazyLoad(
  () => import("@features/projects/pages/ProjectsPage")
);
const ProjectDetailPage = lazyLoad(
  () => import("@features/projects/pages/ProjectDetailPage")
);

export const routes: AppRoute[] = [
  {
    path: "/",
    element: <Navigate to="/auth" replace />,
  },
  {
    path: "/auth",
    name: "Auth",
    element: <AuthPage />,
  },
  {
    path: "/projects",
    name: "Projects",
    auth: true,
    element: <MainLayout />,
    children: [
      {
        path: "",
        name: "Projects",
        element: <ProjectsPage />,
      },
      {
        path: ":projectId",
        name: "Project Detail",
        element: <ProjectDetailPage />,
      },
    ],
  },
  // {
  //   path: "*",
  //   element: <NotFoundPage />,
  // },
];
