import axiosClient from "@/shared/api/axios/axiosClient";
import { ENDPOINTS } from "@/shared/api/endpoints";
import type {
  CreateColumnRequest,
  CreateColumnResponse,
  GetColumnsResponse,
  UpdateColumnRequest,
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

export const updateColumn = ({
  projectId,
  boardId,
  columnId,
  data,
}: UpdateColumnRequest): Promise<CreateColumnResponse> =>
  axiosClient.put(ENDPOINTS.COLUMNS.BY_ID(projectId, boardId, columnId), data);