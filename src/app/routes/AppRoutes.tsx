import { useRoutes } from "react-router-dom";

import { routes } from "./config";
import { withAuthProtection } from "./withAuthProtection";

export const AppRoutes = () => {
  const protectedRoutes = withAuthProtection(routes);
  return useRoutes(protectedRoutes);
};
