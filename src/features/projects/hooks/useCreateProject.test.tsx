import type { PropsWithChildren } from "react";

import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestQueryClient } from "@/test/renderWithProviders";

import { projectKeys } from "../api";
import { createProject } from "../services";
import type { GetProjectsResponse, Project } from "../types";
import { useCreateProject } from "./useCreateProject";

vi.mock("../services", () => ({
  createProject: vi.fn(),
}));

const project: Project = {
  id: "project-1",
  name: "First project",
  key: "FIRST",
  category: "",
  description: "",
  rgb: "#635BFF",
};

describe("useCreateProject", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("runs the success callback before refreshing the project list", async () => {
    const queryClient = createTestQueryClient();
    const events: string[] = [];
    vi.mocked(createProject).mockResolvedValue(project);
    vi.spyOn(queryClient, "invalidateQueries").mockImplementation(async () => {
      events.push("invalidate");
    });
    const wrapper = ({ children }: PropsWithChildren) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useCreateProject(), { wrapper });

    await act(async () => {
      await result.current.mutateAsync({
        data: project,
        options: { onSuccess: () => events.push("close-and-navigate") },
      });
    });

    expect(events).toEqual(["close-and-navigate", "invalidate"]);
  });

  it("keeps the empty onboarding layout stable while creating the first project", async () => {
    const queryClient = createTestQueryClient();
    queryClient.setQueryDefaults(projectKeys.list(), { gcTime: Infinity });
    let finishRequest: ((value: Project) => void) | undefined;
    vi.mocked(createProject).mockImplementation(
      () =>
        new Promise((resolve) => {
          finishRequest = resolve;
        }),
    );
    const wrapper = ({ children }: PropsWithChildren) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useCreateProject(), { wrapper });
    queryClient.setQueryData(projectKeys.list(), {
      pages: [
        {
          data: [],
          page: 1,
          limit: 20,
          totalCount: 0,
          hasNextPage: false,
        } satisfies GetProjectsResponse,
      ],
      pageParams: [1],
    });

    act(() => {
      result.current.mutate({ data: project });
    });

    await waitFor(() => expect(finishRequest).toBeTypeOf("function"));

    expect(
      queryClient.getQueryData<{ pages: GetProjectsResponse[] }>(
        projectKeys.list(),
      )?.pages[0].data,
    ).toEqual([]);

    await act(async () => {
      finishRequest?.(project);
    });
  });
});
