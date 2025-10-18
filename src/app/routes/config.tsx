import { lazyLoad } from "@app/routes/lazyLoad";
import { Navigate } from "react-router-dom";

export type AppRoute = {
  path: string;
  element?: React.ReactNode;
  name?: string;
  auth?: boolean;
  roles?: Array<"admin" | "member">;
  children?: AppRoute[];
};

const LoginPage = lazyLoad(() => import("@features/auth/pages/LoginPage"));
const ProjectListPage = lazyLoad(
  () => import("@features/projects/pages/ProjectListPage")
);
const ProjectDetailPage = lazyLoad(
  () => import("@features/projects/pages/ProjectDetailPage")
);

export const routes: AppRoute[] = [
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    name: "Login",
    element: <LoginPage />,
  },
  {
    path: "/projects",
    name: "Projects",
    auth: true,
    element: <ProjectListPage />,
    children: [
      {
        path: ":projectId",
        name: "Project Detail",
        auth: true,
        element: <ProjectDetailPage />,
      },
    ],
  },
  // {
  //   path: "*",
  //   element: <NotFoundPage />,
  // },
];
