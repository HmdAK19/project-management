import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { documentKeys } from "@features/documents/api";
import {
  createDocument,
  deleteDocument,
  getDocuments,
  updateDocument,
} from "@features/documents/services";
import type { DocumentInput } from "@features/documents/types";
import type { ProjectDocument } from "@features/documents/types";
import {
  handleSuccess,
  optimisticUpdate,
  rollback,
} from "@shared/api/react-query";
import { useToast } from "@shared/hooks/useToast";

type UpdateDocumentVariables = {
  id: string;
  input: DocumentInput;
};

const getMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const useDocuments = (projectId: string) => useQuery({
  queryKey: documentKeys.list(projectId),
  queryFn: () => getDocuments(projectId),
  enabled: Boolean(projectId),
});

export const useDocumentMutations = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = documentKeys.list(projectId);

  const onError = (fallback: string) =>
    (error: unknown, variables: unknown, context: unknown) => {
      rollback<ProjectDocument[]>(queryClient, queryKey)(
        error,
        variables,
        context,
      );
      showToast(getMessage(error, fallback), "error");
    };

  const create = useMutation({
    mutationFn: (input: DocumentInput) => createDocument(input),
    onMutate: (input) =>
      optimisticUpdate<ProjectDocument[], ProjectDocument, DocumentInput>({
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
        updateCache: (documents, document) =>
          documents ? [document, ...documents] : documents,
      }),
    onError: onError("Could not create document"),
    onSuccess: handleSuccess<ProjectDocument, DocumentInput>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Document created", "success"),
    }),
  });

  const update = useMutation({
    mutationFn: ({ id, input }: UpdateDocumentVariables) =>
      updateDocument(id, input),
    onMutate: (variables) =>
      optimisticUpdate<
        ProjectDocument[],
        UpdateDocumentVariables,
        UpdateDocumentVariables
      >({
        queryClient,
        queryKey,
        variables,
        buildOptimisticItem: (data) => data,
        updateCache: (documents, { id, input }) =>
          documents?.map((document) =>
            document.id === id
              ? {
                  ...document,
                  ...input,
                  updatedAt: new Date().toISOString(),
                }
              : document,
          ),
      }),
    onError: onError("Could not update document"),
    onSuccess: handleSuccess<ProjectDocument, UpdateDocumentVariables>(
      queryClient,
      {
        invalidate: [queryKey],
        after: () => showToast("Changes saved", "success"),
      },
    ),
  });

  const remove = useMutation({
    mutationFn: deleteDocument,
    onMutate: (documentId) =>
      optimisticUpdate<ProjectDocument[], string, string>({
        queryClient,
        queryKey,
        variables: documentId,
        buildOptimisticItem: (id) => id,
        updateCache: (documents, deletedDocumentId) =>
          documents?.filter(
            (document) => document.id !== deletedDocumentId,
          ),
      }),
    onError: onError("Could not delete document"),
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Document deleted", "success"),
    }),
  });

  return { create, update, remove };
};
