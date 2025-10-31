import type { FailedQueueItem } from "@shared/api/types";

let failedQueue: FailedQueueItem[] = [];

export const addRequestToQueue = () => {
  return new Promise<string>((resolve, reject) => {
    failedQueue.push({ resolve, reject });
  });
};

export const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else if (token) resolve(token);
  });
  failedQueue = [];
};
