import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type {
  CreateColumnRequest,
  CreateColumnResponse,
  GetColumnsResponse,
} from "@features/columns/types";

export const PAGE_SIZE = 10;

export const getColumns = (
  projectId: string,
  boardId: string
): Promise<GetColumnsResponse> =>
  axiosClient.get(ENDPOINTS.COLUMNS.ROOT(projectId, boardId));

export const createColumn = ({
  projectId,
  boardId,
  data,
}: CreateColumnRequest): Promise<CreateColumnResponse> =>
  axiosClient.post(ENDPOINTS.COLUMNS.ROOT(projectId, boardId), data);