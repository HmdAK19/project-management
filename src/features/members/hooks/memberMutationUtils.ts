import type { QueryClient } from "@tanstack/react-query";

import type { ProjectMember } from "@features/members/types";
import type { PaginatedResponse } from "@shared/api/types";
import { rollbackInfinite } from "@shared/api/react-query";

export const getMemberErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const rollbackMemberMutation = (
  queryClient: QueryClient,
  queryKey: readonly unknown[],
) =>
  rollbackInfinite<PaginatedResponse<ProjectMember>>(queryClient, queryKey);
