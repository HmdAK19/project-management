import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { memberKeys } from "@features/members/api";
import { getProjectMembers } from "@features/members/services";
import type { ProjectMembersOptions } from "@features/members/types";
import { isApiError } from "@shared/api/utils";

export const useProjectMembers = (
  projectId: string,
  { loadAll = false }: ProjectMembersOptions = {},
) => {
  const query = useInfiniteQuery({
    queryKey: memberKeys.list(projectId),
    queryFn: ({ pageParam }) => getProjectMembers(projectId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (page) =>
      page.hasNextPage ? page.page + 1 : undefined,
    enabled: Boolean(projectId),
    retry: (failureCount, error) =>
      !(isApiError(error) && (error.status === 403 || error.status === 404)) &&
      failureCount < 2,
  });
  const { fetchNextPage, hasNextPage, isFetchingNextPage } = query;

  useEffect(() => {
    if (loadAll && hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, loadAll]);

  return query;
};
