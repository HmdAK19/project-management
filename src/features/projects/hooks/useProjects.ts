import { useInfiniteQuery } from "@tanstack/react-query";

import { projectKeys } from "@features/projects/api/queryKeys";
import { getProjects } from "@features/projects/services";
import type { GetProjectsResponse } from "@features/projects/types";

export const useProjects = () => {
  return useInfiniteQuery<GetProjectsResponse>({
    queryKey: projectKeys.list(),
    queryFn: getProjects,
    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
  });
};
