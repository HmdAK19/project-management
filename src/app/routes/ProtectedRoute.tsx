import { Navigate, useParams } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { useAuth } from "@/features/auth/hooks";
import { Loader } from "@/shared/components";
import { ErrorView } from "@/shared/components";
import { useProjectAuthorization } from "@features/members/hooks";
import type { ProjectPermission } from "@features/members/types";

type Props = {
  children: React.ReactNode;
  permission?: ProjectPermission;
};

export const ProtectedRoute = ({ children, permission }: Props) => {
  const { isAuthenticated, isRoutePending } = useAuth();
  const { projectId = "" } = useParams<{ projectId: string }>();
  const authorization = useProjectAuthorization(permission ? projectId : "");

  if (isRoutePending || (permission && authorization.isLoading)) return <Loader />;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.AUTH} replace />;
  }

  if (permission && !authorization.can(permission)) {
    return (
      <ErrorView
        title="Access denied"
        error={new Error("You do not have permission to view this page.")}
      />
    );
  }

  return <>{children}</>;
};
