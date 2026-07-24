import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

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
  optimisticUpdateInfinite,
  rollbackInfinite,
} from "@shared/api/react-query";
import type { PaginatedResponse } from "@shared/api/types";
import { useToast } from "@shared/hooks/useToast";

type UpdateDocumentVariables = {
  id: string;
  input: DocumentInput;
};

const getMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const useDocuments = (projectId: string) => useInfiniteQuery({
  queryKey: documentKeys.list(projectId),
  queryFn: ({ pageParam }) => getDocuments(projectId, pageParam),
  initialPageParam: 1,
  getNextPageParam: (page) =>
    page.hasNextPage ? page.page + 1 : undefined,
  enabled: Boolean(projectId),
});

export const useDocumentMutations = (projectId: string) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const queryKey = documentKeys.list(projectId);

  const onError = (fallback: string) =>
    (error: unknown, variables: unknown, context: unknown) => {
      rollbackInfinite<PaginatedResponse<ProjectDocument>>(
        queryClient,
        queryKey,
      )(
        error,
        variables,
        context,
      );
      showToast(getMessage(error, fallback), "error");
    };

  const create = useMutation({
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
    onError: onError("Could not delete document"),
    onSuccess: handleSuccess<void, string>(queryClient, {
      invalidate: [queryKey],
      after: () => showToast("Document deleted", "success"),
    }),
  });

  return { create, update, remove };
};
