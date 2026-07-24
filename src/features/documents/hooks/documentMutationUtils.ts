import type { QueryClient } from "@tanstack/react-query";

import type { ProjectDocument } from "@features/documents/types";
import { rollbackInfinite } from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";

export const getDocumentErrorMessage = (
  error: unknown,
  fallback: string,
) => (error instanceof Error ? error.message : fallback);

export const rollbackDocumentMutation = (
  queryClient: QueryClient,
  queryKey: readonly unknown[],
) =>
  rollbackInfinite<PaginatedResponse<ProjectDocument>>(
    queryClient,
    queryKey,
  );
