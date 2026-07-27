import { ProtectedRoute } from "@app/routes/ProtectedRoute";
import type { AppRoute } from "@app/routes/config";

export const withAuthProtection = (routes: AppRoute[]): AppRoute[] =>
  routes.map((route) => {
    if (route.auth || route.permission) {
      return {
        ...route,
        element: (
          <ProtectedRoute
            permission={route.permission}
            pendingFallback={route.pendingFallback}
          >
            {route.element}
          </ProtectedRoute>
        ),
        children: route.children ? withAuthProtection(route.children) : [],
      };
    }

    if (route.children) {
      return { ...route, children: withAuthProtection(route.children) };
    }

    return route;
  });
