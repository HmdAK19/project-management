import { useQuery } from "@tanstack/react-query";

import { columnKeys } from "../api";
import { getColumns } from "../services";

export const useColumns = (projectId: string, boardId: string) =>
  useQuery({
    queryKey: columnKeys.list(projectId, boardId),
    queryFn: () => getColumns(projectId, boardId),
    enabled: Boolean(projectId && boardId),
  });
