import type { AppRoute } from "./config";
import { GuestRoute } from "./GuestRoute";
import { ProtectedRoute } from "./ProtectedRoute";

export const withAuthProtection = (routes: AppRoute[]): AppRoute[] =>
  routes.map((route) => {
    if (route.guestOnly) {
      return {
        ...route,
        element: <GuestRoute>{route.element}</GuestRoute>,
        children: route.children ? withAuthProtection(route.children) : [],
      };
    }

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
