import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Column } from "@features/columns";
import type { CreateTaskRequest, Task } from "@features/tasks";

import type { Board } from "../types";
import { useBoardTaskController } from "./useBoardTaskController";

const mutations = vi.hoisted(() => ({
  create: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
}));

vi.mock("@features/tasks", () => ({
  useCreateTask: () => ({ mutate: mutations.create, isPending: false }),
  useUpdateTask: () => ({ mutate: mutations.update, isPending: false }),
  useDeleteTask: () => ({ mutate: mutations.remove, isPending: false }),
}));

const column = { id: "column-1", status: "todo" } as Column;
const task = {
  id: "task-1",
  columnId: column.id,
  title: "Task",
} as Task;
const board = { columns: [column] } as Board;
const payload = { title: "Updated" } as CreateTaskRequest;

describe("useBoardTaskController", () => {
  beforeEach(() => vi.clearAllMocks());

  it("models create and edit flows independently", () => {
    const { result } = renderHook(() =>
      useBoardTaskController({ projectId: "p1", boardId: "b1", board }),
    );

    act(() => result.current.openCreate(column));
    expect(result.current.editor.column).toBe(column);
    act(() => result.current.editor.submit(payload));
    expect(mutations.create).toHaveBeenCalledWith(payload);

    act(() => result.current.openEdit(task));
    expect(result.current.editor.task).toBe(task);
    act(() => result.current.editor.submit(payload));
    expect(mutations.update).toHaveBeenCalledWith({ id: task.id, ...payload });
  });

  it("deletes only the explicitly selected task", () => {
    const { result } = renderHook(() =>
      useBoardTaskController({ projectId: "p1", boardId: "b1", board }),
    );

    act(() => result.current.deletion.request(task));
    act(() => result.current.deletion.confirm());

    expect(mutations.remove).toHaveBeenCalledWith({
      columnId: column.id,
      taskId: task.id,
    });
    expect(result.current.deletion.target).toBeNull();
  });
});
