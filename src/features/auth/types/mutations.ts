import type { UseMutationOptions } from "@tanstack/react-query";

import type { ApiError } from "@shared/api/types";

export type AuthMutationOptions<TData, TVariables> = Omit<
  UseMutationOptions<TData, ApiError, TVariables>,
  "mutationFn" | "mutationKey"
>;
