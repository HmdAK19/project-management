export interface RefreshResponse {
  accessToken: string;
}

export interface FailedQueueItem {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

export type AuthToken = string | null;
