import { beforeEach, describe, expect, it, vi } from "vitest";

import axiosClient from "@shared/api/axios";

import { createProject, updateProject } from "./index";

vi.mock("@shared/api/axios", () => ({
  default: {
    post: vi.fn(),
    put: vi.fn(),
  },
}));

const project = {
  id: "project-1",
  name: "First project",
  key: "FIRST",
  category: "",
  description: "",
  rgb: "#635BFF",
};

describe("project service mutations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the created project from the API response body", async () => {
    vi.mocked(axiosClient.post).mockResolvedValue({ data: project });

    const result = await createProject({ data: project });

    expect(result).toEqual(project);
  });

  it("returns the updated project from the API response body", async () => {
    vi.mocked(axiosClient.put).mockResolvedValue({ data: project });

    const result = await updateProject({
      data: { id: project.id, data: project },
    });

    expect(result).toEqual(project);
  });
});
