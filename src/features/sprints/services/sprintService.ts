import axiosClient from "@shared/api/axios";

import { mapSprintResponse, sprintEndpoints } from "../api";
import type {
  CompleteSprintPayload,
  Sprint,
  SprintApiResponse,
  SprintPayload,
  SprintStatus,
  UpdateSprintPayload,
} from "../types";

const toApiStatus = (status: SprintStatus) => status.toUpperCase();

export const getSprints = async (projectId: string): Promise<Sprint[]> => {
  const response = await axiosClient.get<SprintApiResponse[]>(
    sprintEndpoints.root,
    { params: { projectId } },
  );
  return response.data.map(mapSprintResponse);
};

export const createSprint = async (payload: SprintPayload): Promise<Sprint> => {
  const response = await axiosClient.post<SprintApiResponse>(
    sprintEndpoints.root,
    { ...payload, status: "FUTURE" },
  );
  return mapSprintResponse(response.data);
};

export const updateSprint = async (
  payload: UpdateSprintPayload,
): Promise<Sprint> => {
  const { id, status, name, startDate, endDate, goal } = payload;
  const response = await axiosClient.put<SprintApiResponse>(
    sprintEndpoints.byId(id),
    { name, startDate, endDate, goal, status: toApiStatus(status) },
  );
  return mapSprintResponse(response.data);
};

export const startSprint = async (sprintId: string): Promise<void> => {
  await axiosClient.patch(sprintEndpoints.status(sprintId), {
    status: "ACTIVE",
  });
};

export const completeSprint = async (
  payload: CompleteSprintPayload,
): Promise<void> => {
  await axiosClient.post(sprintEndpoints.complete(payload.sprintId), {
    moveToSprintId: payload.moveToSprintId,
  });
};

export const deleteSprint = async (sprintId: string): Promise<void> => {
  await axiosClient.delete(sprintEndpoints.byId(sprintId));
};
