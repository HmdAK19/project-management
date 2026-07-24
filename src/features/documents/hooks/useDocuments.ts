import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { documentKeys } from "@features/documents/api/queryKeys";
import {
  createDocument,
  deleteDocument,
  getDocuments,
  updateDocument,
} from "@features/documents/services";
import type { DocumentInput } from "@features/documents/types";
import { useToast } from "@shared/hooks/useToast";

export const useDocuments = (projectId: string) => useQuery({
  queryKey: documentKeys.list(projectId),
  queryFn: () => getDocuments(projectId),
  enabled: Boolean(projectId),
});

export const useDocumentMutations = (projectId: string) => {
  const client = useQueryClient();
  const { showToast } = useToast();
  const refresh = () => client.invalidateQueries({
    queryKey: documentKeys.list(projectId),
  });
  const create = useMutation({ mutationFn: (input: DocumentInput) => createDocument(input), onSuccess: async () => { await refresh(); showToast("Document created", "success"); } });
  const update = useMutation({ mutationFn: ({ id, input }: { id: string; input: DocumentInput }) => updateDocument(id, input), onSuccess: async () => { await refresh(); showToast("Changes saved", "success"); } });
  const remove = useMutation({ mutationFn: deleteDocument, onSuccess: async () => { await refresh(); showToast("Document deleted", "success"); } });
  return { create, update, remove };
};
