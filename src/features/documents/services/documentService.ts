import axiosClient from "@shared/api/axios/axiosClient";
import type { ApiResponse } from "@shared/api/types";
import type { DocumentInput, ProjectDocument } from "@features/documents/types";

const ROOT = "/wiki";
const unwrap = <T,>(response: ApiResponse<T>): T => response.data;

export const documentService = {
  async list(projectId: string): Promise<ProjectDocument[]> {
    return unwrap(await axiosClient.get(ROOT, { params: { projectId } }));
  },
  async create(input: DocumentInput): Promise<ProjectDocument> {
    return unwrap(await axiosClient.post(ROOT, input));
  },
  async update(id: string, input: DocumentInput): Promise<ProjectDocument> {
    return unwrap(await axiosClient.put(`${ROOT}/${id}`, input));
  },
  async remove(id: string): Promise<void> {
    await axiosClient.delete(`${ROOT}/${id}`);
  },
};
