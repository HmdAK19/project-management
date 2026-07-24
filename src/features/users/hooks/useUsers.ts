import { useQuery } from "@tanstack/react-query";

import { userKeys } from "@features/users/api";
import { getUsers } from "@features/users/services";

export const useUsers = () =>
  useQuery({ queryKey: userKeys.list(), queryFn: getUsers });
