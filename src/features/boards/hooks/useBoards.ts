import { useInfiniteQuery } from "@tanstack/react-query";
import type { GetBoardsResponse } from "@features/boards/types";
import { getBoards } from "@features/boards/services";

export const useBoards = (projectId?: string) => {
  const isValid = Boolean(projectId);

  return useInfiniteQuery<GetBoardsResponse>({
    queryKey: ["boards", projectId],
    queryFn: getBoards(projectId!),
    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: isValid,
    staleTime: 1000 * 60,
  });
};
