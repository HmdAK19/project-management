import axiosClient from "@shared/api/axios/axiosClient";
import type { ActivityLog } from "@features/activity/types";
export const activityService = { list: async (projectId: string, before?: string, limit = 30) => (await axiosClient.get<ActivityLog[]>("/activity", { params: { projectId, before, limit } })).data };
