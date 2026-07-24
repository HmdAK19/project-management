import { useMutation, useQueryClient } from "@tanstack/react-query";

import { documentKeys } from "@features/documents/api";
import { updateDocument } from "@features/documents/services";
import type {
  DocumentInput,
  ProjectDocument,
} from "@features/documents/types";
import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks/useToast";
import {
  getDocumentErrorMessage,
  rollbackDocumentMutation,
} from "./documentMutationUtils";

export type UpdateDocumentVariables = {
  id: string;
  input: DocumentInput;
};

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
        getDocumentErrorMessage(error, "Could not update document"),
        "error",
      );
    },
    onSuccess: handleSuccess<ProjectDocument, UpdateDocumentVariables>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () => showToast("Changes saved", "success"),
      },
    ),
  });
};
