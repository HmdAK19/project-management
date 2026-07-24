import axiosClient from "@shared/api/axios/axiosClient";
import type { ApiResponse } from "@shared/api/types";
import type { PaginatedResponse } from "@shared/api/types";
import { DEFAULT_PAGE_SIZE } from "@shared/api/constants";
import { documentEndpoints } from "@features/documents/api";
import type { DocumentInput, ProjectDocument } from "@features/documents/types";

const unwrap = <T,>(response: ApiResponse<T>): T => response.data;

export const getDocuments = async (
  projectId: string,
  page: number,
): Promise<PaginatedResponse<ProjectDocument>> => {
  const response = await axiosClient.get<PaginatedResponse<ProjectDocument>>(
    documentEndpoints.root,
    {
      params: { projectId, page, limit: DEFAULT_PAGE_SIZE },
    },
  );
  return response.data;
};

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
