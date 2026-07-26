import { useQuery } from "@tanstack/react-query";

import { columnKeys } from "@features/columns/api";
import { getColumns } from "@features/columns/services";

export const useColumns = (projectId: string, boardId: string) =>
  useQuery({
    queryKey: columnKeys.list(projectId, boardId),
    queryFn: () => getColumns(projectId, boardId),
    enabled: Boolean(projectId && boardId),
  });
