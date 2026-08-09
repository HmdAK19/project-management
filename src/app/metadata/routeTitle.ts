import { matchRoutes } from "react-router-dom";

import { routes } from "@app/routes/config";

const hasTitleKey = (route: object): route is { titleKey: string } =>
  "titleKey" in route && typeof route.titleKey === "string";

export const resolveRouteTitleKey = (pathname: string): string | undefined => {
  const matches = matchRoutes(routes, pathname);

  for (let index = (matches?.length ?? 0) - 1; index >= 0; index -= 1) {
    const route = matches?.[index]?.route;
    if (route && hasTitleKey(route)) return route.titleKey;
  }

  return undefined;
};
