import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { VirtualList } from "./VirtualList";

vi.mock("react-virtuoso", async () => import("@/test/mocks/reactVirtuoso"));

const Skeletons = ({ count }: { count: number }) => (
  <div data-testid="skeletons">{count}</div>
);

const items = [
  { id: "one", label: "First" },
  { id: "two", label: "Second" },
];

describe("VirtualList", () => {
  it("renders items in order and forwards their indexes", () => {
    render(
      <VirtualList
        ariaLabel="Projects"
        data={items}
        getItemKey={(item) => item.id}
        renderItem={(item, index) => `${index}:${item.label}`}
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByLabelText("Projects")).toHaveTextContent(
      "0:First1:Second",
    );
  });

  it("loads only when another page is available and idle", () => {
    const loadMore = vi.fn();
    const { rerender } = render(
      <VirtualList
        data={items}
        hasNextPage
        loadMore={loadMore}
        renderItem={(item) => item.label}
        skeletons={Skeletons}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Reach virtual end" }));
    expect(loadMore).toHaveBeenCalledOnce();

    rerender(
      <VirtualList
        data={items}
        hasNextPage
        isFetchingNextPage
        loadMore={loadMore}
        renderItem={(item) => item.label}
        skeletons={Skeletons}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Reach virtual end" }));
    expect(loadMore).toHaveBeenCalledOnce();
  });

  it("does not load after the final page", () => {
    const loadMore = vi.fn();
    render(
      <VirtualList
        data={items}
        hasNextPage={false}
        loadMore={loadMore}
        renderItem={(item) => item.label}
        skeletons={Skeletons}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Reach virtual end" }));
    expect(loadMore).not.toHaveBeenCalled();
  });

  it("keeps existing data visible while showing the next-page loader", () => {
    render(
      <VirtualList
        data={items}
        isFetchingNextPage
        renderItem={(item) => item.label}
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByText("First")).toBeVisible();
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByTestId("skeletons")).toHaveTextContent("3");
  });

  it("replaces an empty initial result with five skeletons", () => {
    render(
      <VirtualList
        data={[]}
        isLoading
        renderItem={() => null}
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByTestId("skeletons")).toHaveTextContent("5");
    expect(
      screen.queryByRole("button", { name: "Reach virtual end" }),
    ).not.toBeInTheDocument();
  });
});
