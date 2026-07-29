import { useQuery } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { getBoards } from "@features/boards/services";

export const useBoards = (projectId: string) =>
  useQuery({
    queryKey: boardKeys.list(projectId),
    queryFn: () => getBoards(projectId),
    enabled: !!projectId,
  });
