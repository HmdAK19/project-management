import { useQuery } from "@tanstack/react-query";

import { boardKeys } from "@features/boards/api";
import { getBoard } from "@features/boards/services";

export const useBoard = (boardId: string) =>
  useQuery({
    queryKey: boardKeys.detail(boardId),
    queryFn: () => getBoard(boardId),
    enabled: !!boardId,
  });
