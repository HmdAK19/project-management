import { useQuery } from "@tanstack/react-query";

import { getAvailableUsers } from "@features/members/services";
import { memberKeys } from "@features/members/api";

export const useAvailableUsers = (projectId: string) =>
  useQuery({
    queryKey: memberKeys.available(projectId),
    queryFn: () => getAvailableUsers(projectId),
    enabled: Boolean(projectId),
  });
