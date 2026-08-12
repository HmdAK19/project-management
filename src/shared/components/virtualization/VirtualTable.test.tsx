import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { VirtualTable, type VirtualTableColumn } from "./VirtualTable";

vi.mock("react-virtuoso", async () => import("@/test/mocks/reactVirtuoso"));

type Row = { id: string; name: string; status: string };

const Skeletons = ({ count }: { count: number }) => (
  <div data-testid="skeletons">{count}</div>
);

const columns: VirtualTableColumn<Row>[] = [
  { key: "name", header: "Name", render: (row) => row.name },
  {
    key: "status",
    header: "Status",
    align: "center",
    render: (row) => row.status,
  },
];

const rows: Row[] = [
  { id: "1", name: "Alpha", status: "Open" },
  { id: "2", name: "Beta", status: "Done" },
];

describe("VirtualTable", () => {
  it("renders accessible headers and cells in column order", () => {
    render(
      <VirtualTable
        ariaLabel="Issues"
        columns={columns}
        data={rows}
        getRowKey={(row) => row.id}
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByRole("columnheader", { name: "Name" })).toBeVisible();
    expect(screen.getByRole("columnheader", { name: "Status" })).toBeVisible();
    const renderedRows = screen.getAllByRole("row");
    expect(within(renderedRows[1]).getAllByRole("cell")[0]).toHaveTextContent(
      "Alpha",
    );
    expect(within(renderedRows[1]).getAllByRole("cell")[1]).toHaveTextContent(
      "Open",
    );
  });

  it("blocks end loading while a request is already in flight", () => {
    const loadMore = vi.fn();
    render(
      <VirtualTable
        columns={columns}
        data={rows}
        hasNextPage
        isFetchingNextPage
        loadMore={loadMore}
        skeletons={Skeletons}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Reach virtual end" }));
    expect(loadMore).not.toHaveBeenCalled();
    expect(
      screen.getByRole("progressbar", { name: "Loading more rows" }),
    ).toBeVisible();
    expect(screen.getByText("Alpha")).toBeVisible();
  });

  it("shows the initial loading state with live status semantics", () => {
    render(
      <VirtualTable
        columns={columns}
        data={[]}
        isLoading
        skeletons={Skeletons}
      />,
    );

    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByTestId("skeletons")).toHaveTextContent("5");
  });
});
