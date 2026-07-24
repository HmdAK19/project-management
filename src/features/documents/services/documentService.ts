import axiosClient from "@shared/api/axios/axiosClient";
import type { ApiResponse } from "@shared/api/types";
import { documentEndpoints } from "@features/documents/api/endpoints";
import type { DocumentInput, ProjectDocument } from "@features/documents/types";

const unwrap = <T,>(response: ApiResponse<T>): T => response.data;

export const getDocuments = async (
  projectId: string,
): Promise<ProjectDocument[]> =>
  unwrap(
    await axiosClient.get(documentEndpoints.root, { params: { projectId } }),
  );

export const createDocument = async (
  input: DocumentInput,
): Promise<ProjectDocument> =>
  unwrap(await axiosClient.post(documentEndpoints.root, input));

export const updateDocument = async (
  id: string,
  input: DocumentInput,
): Promise<ProjectDocument> =>
  unwrap(await axiosClient.put(documentEndpoints.byId(id), input));

export const deleteDocument = async (id: string): Promise<void> => {
  await axiosClient.delete(documentEndpoints.byId(id));
};
