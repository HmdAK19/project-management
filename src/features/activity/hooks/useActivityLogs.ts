import { useInfiniteQuery } from "@tanstack/react-query";
import { activityKeys } from "@features/activity/api/queryKeys";
import { getActivityLogs } from "@features/activity/services";

const PAGE_SIZE = 30;

export const useActivityLogs = (projectId: string) =>
  useInfiniteQuery({
    queryKey: activityKeys.project(projectId),
    queryFn: ({ pageParam }) =>
      getActivityLogs(projectId, pageParam, PAGE_SIZE),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) =>
      page.length === PAGE_SIZE ? page[page.length - 1]?.timestamp : undefined,
    enabled: Boolean(projectId),
  });
