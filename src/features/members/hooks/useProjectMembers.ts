import { useEffect } from "react";

import { useInfiniteQuery } from "@tanstack/react-query";

import { isApiError } from "@shared/api/utils";

import { memberKeys } from "../api";
import { getProjectMembers } from "../services";
import type { ProjectMembersOptions } from "../types";

export const useProjectMembers = (
  projectId: string,
  { loadAll = false, enabled = true }: ProjectMembersOptions = {},
) => {
  const query = useInfiniteQuery({
    queryKey: memberKeys.list(projectId),
    queryFn: ({ pageParam }) => getProjectMembers(projectId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (page) => (page.hasNextPage ? page.page + 1 : undefined),
    enabled: enabled && Boolean(projectId),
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
