import { Navigate, useParams } from "react-router-dom";

import { useAuth } from "@features/auth";
import { useProjectAuthorization } from "@features/members";
import type { ProjectPermission } from "@features/members";
import { Loader, PageLoader } from "@shared/components";
import { ROUTES } from "@shared/constants/routes";

import { AccessDeniedPage } from "./AccessDeniedPage";

type Props = {
  children: React.ReactNode;
  permission?: ProjectPermission;
  pendingFallback?: React.ReactNode;
};

export const ProtectedRoute = ({
  children,
  permission,
  pendingFallback = <PageLoader />,
}: Props) => {
  const { isAuthenticated, isRoutePending } = useAuth();
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(permission ? projectId : "");

  if (isRoutePending) return <Loader />;

  if (permission && authorization.isLoading) return <>{pendingFallback}</>;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.AUTH} replace />;
  }

  if (permission && !authorization.can(permission)) {
    return <AccessDeniedPage />;
  }

  return <>{children}</>;
};
