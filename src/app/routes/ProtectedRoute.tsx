import { Navigate, useParams } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { useAuth } from "@/features/auth/hooks";
import { Loader, PageLoader } from "@/shared/components";
import { AccessDeniedPage } from "@app/routes/AccessDeniedPage";
import { useProjectAuthorization } from "@features/members/hooks";
import type { ProjectPermission } from "@features/members/types";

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
