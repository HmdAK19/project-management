export const documentEndpoints = {
  root: "/wiki",
  byId: (documentId: string) => `/wiki/${documentId}`,
} as const;
