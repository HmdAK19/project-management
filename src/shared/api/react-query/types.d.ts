import "@tanstack/react-query";

interface AppMutationMeta extends Record<string, unknown> {
  suppressGlobalErrorToast?: boolean;
}

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: AppMutationMeta;
  }
}
