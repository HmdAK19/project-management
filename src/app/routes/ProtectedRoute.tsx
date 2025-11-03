import { Navigate } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { useAuth } from "@/features/auth/hooks/useAuth";

type Props = {
  children: React.ReactNode;
};

export const ProtectedRoute = ({ children }: Props) => {
  const { isAuthenticated, isRoutePending } = useAuth();

  if (isRoutePending) return null;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.AUTH} replace />;
  }

  return <>{children}</>;
};
