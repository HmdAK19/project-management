import { useCreateDocument } from "./useCreateDocument";
import { useDeleteDocument } from "./useDeleteDocument";
import { useUpdateDocument } from "./useUpdateDocument";

export const useDocumentMutations = (projectId: string) => ({
  create: useCreateDocument(projectId),
  update: useUpdateDocument(projectId),
  remove: useDeleteDocument(projectId),
});
