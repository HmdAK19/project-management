import type { ReactNode } from "react";

import { Navigate } from "react-router-dom";

import { useAuth } from "@features/auth";
import { ROUTES } from "@shared/constants";

export const GuestRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <Navigate to={ROUTES.PROJECTS} replace />
  ) : (
    <>{children}</>
  );
};
