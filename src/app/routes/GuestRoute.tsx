import type { ReactNode } from "react";

import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "@features/auth";
import { ROUTES } from "@shared/constants";

export const GuestRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const requestedPath = (location.state as { from?: unknown } | null)?.from;
  const destination =
    typeof requestedPath === "string" &&
    requestedPath.startsWith("/") &&
    !requestedPath.startsWith(ROUTES.AUTH)
      ? requestedPath
      : ROUTES.PROJECTS;

  return isAuthenticated ? (
    <Navigate to={destination} replace />
  ) : (
    <>{children}</>
  );
};
