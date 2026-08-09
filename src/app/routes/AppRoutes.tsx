import { useRoutes } from "react-router-dom";

import { routes } from "./config";
import { AuthBootstrapGate } from "./AuthBootstrapGate";
import { withAuthProtection } from "./withAuthProtection";

export const AppRoutes = () => {
  const protectedRoutes = withAuthProtection(routes);
  const routeElement = useRoutes(protectedRoutes);

  return <AuthBootstrapGate>{routeElement}</AuthBootstrapGate>;
};
