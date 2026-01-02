import { useQuery } from "@tanstack/react-query";
import type { GetColumnsResponse } from "@features/columns/types";
import { getColumns } from "@features/columns/services";

export const useColumns = (projectId?: string, boardId?: string) => {
  const isValid = Boolean(projectId && boardId);

  return useQuery<GetColumnsResponse>({
    queryKey: ["columns", projectId, boardId],
    queryFn: () => getColumns(projectId!, boardId!),
    enabled: isValid,
  });
};
