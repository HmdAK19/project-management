import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Column, CreateColumnRequest } from "@features/columns";

import { useBoardColumnController } from "./useBoardColumnController";

const mutations = vi.hoisted(() => ({
  create: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
}));

vi.mock("@features/columns", () => ({
  useCreateColumn: () => ({ mutate: mutations.create, isPending: false }),
  useUpdateColumn: () => ({ mutate: mutations.update, isPending: false }),
  useDeleteColumn: () => ({ mutate: mutations.remove, isPending: false }),
}));

const column = { id: "column-1", title: "Todo" } as Column;
const payload = { title: "Doing" } as CreateColumnRequest;

describe("useBoardColumnController", () => {
  beforeEach(() => vi.clearAllMocks());

  it("keeps create and edit states explicit", () => {
    const { result } = renderHook(() =>
      useBoardColumnController({ projectId: "p1", boardId: "b1" }),
    );

    act(() => result.current.editor.openCreate());
    expect(result.current.editor.open).toBe(true);
    expect(result.current.editor.column).toBeNull();
    act(() => result.current.editor.submit(payload));
    expect(mutations.create).toHaveBeenCalledWith(payload);

    act(() => result.current.editor.openEdit(column));
    expect(result.current.editor.column).toBe(column);
    act(() => result.current.editor.submit(payload));
    expect(mutations.update).toHaveBeenCalledWith({
      id: column.id,
      ...payload,
    });
  });

  it("deletes only the selected column", () => {
    const { result } = renderHook(() =>
      useBoardColumnController({ projectId: "p1", boardId: "b1" }),
    );

    act(() => result.current.deletion.request(column));
    act(() => result.current.deletion.confirm());

    expect(mutations.remove).toHaveBeenCalledWith(column.id);
    expect(result.current.deletion.target).toBeNull();
  });
});
