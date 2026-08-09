import { useQuery } from "@tanstack/react-query";

import { memberKeys } from "../api";
import { getAvailableUsers } from "../services";

export const useAvailableUsers = (projectId: string) =>
  useQuery({
    queryKey: memberKeys.available(projectId),
    queryFn: () => getAvailableUsers(projectId),
    enabled: Boolean(projectId),
  });
