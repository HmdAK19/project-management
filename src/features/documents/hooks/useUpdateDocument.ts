import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks";

import { documentKeys } from "../api";
import { updateDocument } from "../services";
import type { ProjectDocument, UpdateDocumentVariables } from "../types";
import {
  documentMessage,
  getDocumentErrorMessage,
  rollbackDocumentMutation,
} from "./documentMutationUtils";

export const useUpdateDocument = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = documentKeys.list(projectId);

  return useMutation({
    mutationFn: ({ id, input }: UpdateDocumentVariables) =>
      updateDocument(id, input),
    onMutate: (variables) =>
      optimisticUpdateInfinite<
        PaginatedResponse<ProjectDocument>,
        UpdateDocumentVariables,
        UpdateDocumentVariables
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (cache, { id, input }) =>
          cache
            ? {
                ...cache,
                pages: cache.pages.map((page) => ({
                  ...page,
                  data: page.data.map((document) =>
                    document.id === id
                      ? {
                          ...document,
                          ...input,
                          updatedAt: new Date().toISOString(),
                        }
                      : document,
                  ),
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
          documentMessage("notifications.updateFailed"),
        ),
        "error",
      );
    },
    onSuccess: handleSuccess<ProjectDocument, UpdateDocumentVariables>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () =>
          showToast(documentMessage("notifications.updated"), "success"),
      },
    ),
  });
};
