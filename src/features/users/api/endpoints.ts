export const userEndpoints = {
  root: "/users",
  systemRole: (userId: string) => `/users/${userId}/system-role`,
} as const;
