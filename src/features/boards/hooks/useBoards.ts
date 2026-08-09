import { useQuery } from "@tanstack/react-query";

import { boardKeys } from "../api";
import { getBoards } from "../services";

export const useBoards = (projectId: string) =>
  useQuery({
    queryKey: boardKeys.list(projectId),
    queryFn: () => getBoards(projectId),
    enabled: !!projectId,
  });
