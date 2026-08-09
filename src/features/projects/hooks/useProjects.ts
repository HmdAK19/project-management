import { useInfiniteQuery } from "@tanstack/react-query";

import { projectKeys } from "../api";
import { getProjects } from "../services";
import type { GetProjectsResponse } from "../types";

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
