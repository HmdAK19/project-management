import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks";

import { documentKeys } from "../api";
import { deleteDocument } from "../services";
import type { ProjectDocument } from "../types";
import {
  documentMessage,
  getDocumentErrorMessage,
  rollbackDocumentMutation,
} from "./documentMutationUtils";

export const useDeleteDocument = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = documentKeys.list(projectId);

  return useMutation({
    mutationFn: deleteDocument,
    onMutate: (documentId) =>
      optimisticUpdateInfinite<
        PaginatedResponse<ProjectDocument>,
        string,
        string
      >({
        queryClient,
        queryKey,
        variables: documentId,
        buildOptimisticItem: (id) => id,
        updateCache: (cache, deletedDocumentId) =>
          cache
            ? {
                ...cache,
                pages: cache.pages.map((page) => ({
                  ...page,
                  data: page.data.filter(
                    (document) => document.id !== deletedDocumentId,
                  ),
                  totalCount: Math.max(0, page.totalCount - 1),
                })),
              }
            : cache,
      }),
    onError: (error, variables, context) => {
      rollbackDocumentMutation(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(
        getDocumentErrorMessage(
          error,
          documentMessage("notifications.deleteFailed"),
        ),
        "error",
      );
    },
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: () =>
        showToast(documentMessage("notifications.deleted"), "success"),
    }),
  });
};
