import { describe, expect, it } from "vitest";

import type { Board } from "../types";
import { getBoardTaskCount } from "./getBoardTaskCount";

describe("getBoardTaskCount", () => {
  it("returns zero when no board is available", () => {
    expect(getBoardTaskCount()).toBe(0);
  });

  it("counts tasks across every column", () => {
    const board = {
      columns: [{ tasks: [{}, {}] }, { tasks: [{}] }, { tasks: [] }],
    } as Board;

    expect(getBoardTaskCount(board)).toBe(3);
  });
});
