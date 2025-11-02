import { useRoutes } from "react-router-dom";
import { routes } from "@app/routes/config";
import { withAuthProtection } from "@app/routes/withAuthProtection";

export const AppRoutes = () => {
  const protectedRoutes = withAuthProtection(routes);
  return useRoutes(protectedRoutes);
};
