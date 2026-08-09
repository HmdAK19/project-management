import type { QueryClient } from "@tanstack/react-query";

import { NAMESPACES } from "@app/i18n";
import { rollbackInfinite } from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { translate } from "@shared/utils";

import type { ProjectMember } from "../types";

export const memberMessage = (key: string) => translate(NAMESPACES.members, key);

export const getMemberErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const rollbackMemberMutation = (
  queryClient: QueryClient,
  queryKey: readonly unknown[],
) => rollbackInfinite<PaginatedResponse<ProjectMember>>(queryClient, queryKey);
