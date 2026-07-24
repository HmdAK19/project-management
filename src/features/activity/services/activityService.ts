import axiosClient from "@shared/api/axios/axiosClient";
import { activityEndpoints } from "@features/activity/api/endpoints";
import type { ActivityLog } from "@features/activity/types";

export const getActivityLogs = async (
  projectId: string,
  before?: string,
  limit = 30,
): Promise<ActivityLog[]> => {
  const response = await axiosClient.get<ActivityLog[]>(
    activityEndpoints.root,
    {
    params: { projectId, before, limit },
    },
  );

  return response.data;
};
