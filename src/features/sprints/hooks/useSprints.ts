import { useQuery } from "@tanstack/react-query";

import { sprintKeys } from "../api";
import { getSprints } from "../services";

export const useSprints = (projectId: string) =>
  useQuery({
    queryKey: sprintKeys.list(projectId),
    queryFn: () => getSprints(projectId),
    enabled: Boolean(projectId),
  });
