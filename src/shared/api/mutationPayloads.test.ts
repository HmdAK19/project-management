import { beforeEach, describe, expect, it, vi } from "vitest";

import { createBoard } from "@features/boards/services/boardService";
import { createColumn, updateColumn } from "@features/columns/services/columnService";
import { updateSprint } from "@features/sprints/services/sprintService";
import { createSprintTask, createTask, updateSprintTask, updateTask } from "@features/tasks/services/taskService";
import axiosClient from "@shared/api/axios";

vi.mock("@shared/api/axios", () => ({
  default: { post: vi.fn(), put: vi.fn(), patch: vi.fn() },
}));
vi.mock("@features/sprints/api", async (importOriginal) => ({
  ...await importOriginal<typeof import("@features/sprints/api")>(),
  mapSprintResponse: vi.fn(),
}));

describe("API mutation payloads", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axiosClient.post).mockResolvedValue({ data: {} });
    vi.mocked(axiosClient.put).mockResolvedValue({ data: {} });
    vi.mocked(axiosClient.patch).mockResolvedValue({ data: {} });
  });

  it("keeps project and board routing fields out of board and column bodies", async () => {
    await createBoard({ projectId: "project", title: "Board", backgroundColor: "#fff" });
    expect(axiosClient.post).toHaveBeenLastCalledWith("/projects/project/boards", { title: "Board" });

    const column = { projectId: "project", boardId: "board", title: "Column", color: "#fff" };
    await createColumn(column);
    expect(axiosClient.post).toHaveBeenLastCalledWith("/projects/project/boards/board/columns", { title: "Column" });

    await updateColumn({ ...column, id: "column" });
    expect(axiosClient.patch).toHaveBeenLastCalledWith("/projects/project/boards/board/columns/column", { title: "Column" });
  });

  it("lets the backend determine the reporter and uses the resource ID on updates", async () => {
    const sprintTask = {
      title: "Task", priority: "urgent", status: "review",
      projectId: "project", reporterId: "user", sprintId: "sprint",
    } as const;
    const boardTask = { ...sprintTask, boardId: "board", columnId: "column" };

    await createTask(boardTask);
    expect(vi.mocked(axiosClient.post).mock.lastCall?.[1]).not.toHaveProperty("reporterId");
    await createSprintTask(sprintTask);
    expect(axiosClient.post).toHaveBeenLastCalledWith("/tasks", expect.objectContaining({
      projectId: "project", status: "IN_REVIEW", priority: "CRITICAL",
    }));
    expect(vi.mocked(axiosClient.post).mock.lastCall?.[1]).not.toHaveProperty("reporterId");

    await updateTask({ ...boardTask, id: "task" });
    expect(vi.mocked(axiosClient.put).mock.lastCall?.[1]).not.toHaveProperty("reporterId");
    await updateSprintTask({ ...sprintTask, id: "task" });
    const body = vi.mocked(axiosClient.put).mock.lastCall?.[1];
    expect(body).not.toHaveProperty("reporterId");
    expect(body).not.toHaveProperty("projectId");
  });

  it("updates a sprint without sending projectId", async () => {
    await updateSprint({ id: "sprint", projectId: "project", name: "Iteration", status: "active" });
    expect(axiosClient.put).toHaveBeenLastCalledWith("/sprints/sprint", { name: "Iteration", status: "ACTIVE" });
  });
});
