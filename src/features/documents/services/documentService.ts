import axiosClient from "@shared/api/axios/axiosClient";
import type { ApiResponse } from "@shared/api/types";
import type { DocumentInput, ProjectDocument } from "@features/documents/types";

const ROOT = "/wiki";
const unwrap = <T,>(response: ApiResponse<T>): T => response.data;

export const getDocuments = async (
  projectId: string,
): Promise<ProjectDocument[]> =>
  unwrap(await axiosClient.get(ROOT, { params: { projectId } }));

export const createDocument = async (
  input: DocumentInput,
): Promise<ProjectDocument> =>
  unwrap(await axiosClient.post(ROOT, input));

export const updateDocument = async (
  id: string,
  input: DocumentInput,
): Promise<ProjectDocument> =>
  unwrap(await axiosClient.put(`${ROOT}/${id}`, input));

export const deleteDocument = async (id: string): Promise<void> => {
  await axiosClient.delete(`${ROOT}/${id}`);
};
