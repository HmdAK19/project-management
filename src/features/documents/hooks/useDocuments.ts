import { useInfiniteQuery } from "@tanstack/react-query";

import { documentKeys } from "@features/documents/api";
import { getDocuments } from "@features/documents/services";

export const useDocuments = (projectId: string) =>
  useInfiniteQuery({
    queryKey: documentKeys.list(projectId),
    queryFn: ({ pageParam }) => getDocuments(projectId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (page) =>
      page.hasNextPage ? page.page + 1 : undefined,
    enabled: Boolean(projectId),
  });
