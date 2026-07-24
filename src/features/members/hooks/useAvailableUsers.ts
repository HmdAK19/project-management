import { useQuery } from "@tanstack/react-query";

import { getAvailableUsers } from "@features/members/services";
import { userKeys } from "@features/users/api";

export const useAvailableUsers = () =>
  useQuery({
    queryKey: userKeys.list(),
    queryFn: getAvailableUsers,
  });
