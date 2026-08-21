import { Navigate, useLocation, useParams } from "react-router-dom";

import { useAuth } from "@features/auth";
import { useProjectAuthorization } from "@features/members";
import type { ProjectPermission } from "@features/members";
import { Loader, PageLoader } from "@shared/components";
import { ROUTES } from "@shared/constants";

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
  const location = useLocation();
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(permission ? projectId : "");

  if (isRoutePending) return <Loader />;

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.AUTH}
        replace
        state={{ from: location.pathname + location.search + location.hash }}
      />
    );
  }

  if (permission && authorization.isLoading) return <>{pendingFallback}</>;

  if (permission && !authorization.can(permission)) {
    return <AccessDeniedPage />;
  }

  return <>{children}</>;
};
