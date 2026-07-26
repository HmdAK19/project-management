import { useQuery } from "@tanstack/react-query";

import { sprintKeys } from "@features/sprints/api";
import { getSprints } from "@features/sprints/services";

export const useSprints = (projectId: string) =>
  useQuery({
    queryKey: sprintKeys.list(projectId),
    queryFn: () => getSprints(projectId),
    enabled: Boolean(projectId),
  });
