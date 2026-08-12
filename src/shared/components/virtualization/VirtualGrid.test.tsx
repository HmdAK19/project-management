import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { VirtualGrid } from "./VirtualGrid";

vi.mock("react-virtuoso", async () => import("@/test/mocks/reactVirtuoso"));
vi.mock("../../hooks/useCurrentBreakpoint", () => ({
  useCurrentBreakpoint: () => "lg",
}));

const Skeletons = ({ count }: { count: number }) => (
  <div data-testid="skeletons">{count}</div>
);

const items = [
  { id: "1", label: "One" },
  { id: "2", label: "Two" },
];

describe("VirtualGrid", () => {
  it("renders items and their indexes", () => {
    render(
      <VirtualGrid
        ariaLabel="Documents"
        data={items}
        getItemKey={(item) => item.id}
        renderItem={(item, index) => `${index}:${item.label}`}
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByLabelText("Documents")).toHaveTextContent("0:One1:Two");
  });

  it("does not request another page while fetching", () => {
    const loadMore = vi.fn();
    render(
      <VirtualGrid
        data={items}
        hasNextPage
        isFetchingNextPage
        loadMore={loadMore}
        renderItem={(item) => item.label}
        skeletons={Skeletons}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Reach virtual end" }));
    expect(loadMore).not.toHaveBeenCalled();
    expect(screen.getByText("One")).toBeVisible();
    expect(screen.getByTestId("skeletons")).toHaveTextContent("4");
  });

  it("uses two rows of skeletons for the active breakpoint initially", () => {
    render(
      <VirtualGrid
        columns={{ xs: 1, lg: 5 }}
        data={[]}
        isLoading
        renderItem={() => null}
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByTestId("skeletons")).toHaveTextContent("10");
  });
});
