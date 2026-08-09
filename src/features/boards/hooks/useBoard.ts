import { useQuery } from "@tanstack/react-query";

import { boardKeys } from "../api";
import { getBoard } from "../services";

export const useBoard = (boardId: string) =>
  useQuery({
    queryKey: boardKeys.detail(boardId),
    queryFn: () => getBoard(boardId),
    enabled: !!boardId,
  });
