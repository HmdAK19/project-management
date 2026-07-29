import { useInfiniteQuery } from "@tanstack/react-query";
import { activityKeys, getActivityLogs } from "@features/activity";

const PAGE_SIZE = 30;

export const useActivityLogs = (projectId: string) =>
  useInfiniteQuery({
    queryKey: activityKeys.list(projectId),
    queryFn: ({ pageParam }) =>
      getActivityLogs(projectId, pageParam, PAGE_SIZE),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) =>
      page.length === PAGE_SIZE ? page[page.length - 1]?.timestamp : undefined,
    enabled: Boolean(projectId),
  });
