import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  handleSuccess,
  optimisticUpdateInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks";

import { documentKeys } from "../api";
import { createDocument } from "../services";
import type { DocumentInput, ProjectDocument } from "../types";
import {
  documentMessage,
  getDocumentErrorMessage,
  rollbackDocumentMutation,
} from "./documentMutationUtils";

export const useCreateDocument = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = documentKeys.list(projectId);

  return useMutation({
    mutationFn: (input: DocumentInput) => createDocument(input),
    onMutate: (input) =>
      optimisticUpdateInfinite<
        PaginatedResponse<ProjectDocument>,
        ProjectDocument,
        DocumentInput
      >({
        queryClient,
        queryKey,
        variables: input,
        buildOptimisticItem: (data) => {
          const now = new Date().toISOString();
          return {
            ...data,
            id: `optimistic-${crypto.randomUUID()}`,
            slug: "",
            createdAt: now,
            updatedAt: now,
          };
        },
        updateCache: (cache, document) => {
          if (!cache) return cache;
          const [firstPage, ...remainingPages] = cache.pages;
          if (!firstPage) return cache;
          return {
            ...cache,
            pages: [
              {
                ...firstPage,
                data: [document, ...firstPage.data],
                totalCount: firstPage.totalCount + 1,
              },
              ...remainingPages,
            ],
          };
        },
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
          documentMessage("notifications.createFailed"),
        ),
        "error",
      );
    },
    onSuccess: handleSuccess<ProjectDocument, DocumentInput>(queryClient, {
      invalidate: [queryKey],
      after: () =>
        showToast(documentMessage("notifications.created"), "success"),
    }),
  });
};
