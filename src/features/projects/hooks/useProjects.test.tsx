import type { PropsWithChildren } from "react";

import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { describe, expect, it } from "vitest";

import { createProjectFixture } from "@/test/factories/projectFactory";
import { server } from "@/test/server";
import { createTestQueryClient } from "@/test/renderWithProviders";
import { DEFAULT_PAGE_SIZE } from "@shared/api/constants";

import { useProjects } from "./useProjects";

const endpoint = "http://localhost:4000/api/projects";

const createWrapper = () => {
  const queryClient = createTestQueryClient();
  return ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("useProjects", () => {
  it("appends pages using the correct page parameter and stops at the end", async () => {
    const requestedPages: string[] = [];
    server.use(
      http.get(endpoint, ({ request }) => {
        const url = new URL(request.url);
        const page = url.searchParams.get("page") ?? "1";
        requestedPages.push(page);

        return HttpResponse.json({
          data: {
            data: [createProjectFixture({ id: page, name: `Page ${page}` })],
            page: Number(page),
            limit: DEFAULT_PAGE_SIZE,
            totalCount: 2,
            hasNextPage: page === "1",
          },
        });
      }),
    );

    const { result } = renderHook(() => useProjects(), {
      wrapper: createWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    let nextPageResult:
      | Awaited<ReturnType<typeof result.current.fetchNextPage>>
      | undefined;
    await act(async () => {
      nextPageResult = await result.current.fetchNextPage();
    });
    await waitFor(() => expect(requestedPages).toEqual(["1", "2"]));
    if (!nextPageResult) throw new Error("Missing next-page query result.");
    expect(nextPageResult.error).toBeNull();
    expect(nextPageResult.data?.pages).toHaveLength(2);

    expect(requestedPages).toEqual(["1", "2"]);
    expect(nextPageResult.data?.pages.flatMap((page) => page.data)).toEqual([
      expect.objectContaining({ id: "1" }),
      expect.objectContaining({ id: "2" }),
    ]);
    expect(nextPageResult.hasNextPage).toBe(false);

    await act(async () => result.current.fetchNextPage());
    expect(requestedPages).toEqual(["1", "2"]);
  });

  it("keeps the previous page when loading the next page fails", async () => {
    server.use(
      http.get(endpoint, ({ request }) => {
        const page = new URL(request.url).searchParams.get("page") ?? "1";
        if (page === "2") {
          return HttpResponse.json({ message: "Unavailable" }, { status: 500 });
        }

        return HttpResponse.json({
          data: {
            data: [createProjectFixture({ id: "stable" })],
            page: 1,
            limit: DEFAULT_PAGE_SIZE,
            totalCount: 2,
            hasNextPage: true,
          },
        });
      }),
    );

    const { result } = renderHook(() => useProjects(), {
      wrapper: createWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    await act(async () => result.current.fetchNextPage());
    await waitFor(() => expect(result.current.isFetchNextPageError).toBe(true));

    expect(result.current.data?.pages).toHaveLength(1);
    expect(result.current.data?.pages[0].data[0].id).toBe("stable");
  });
});
