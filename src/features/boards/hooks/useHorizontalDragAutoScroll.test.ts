import { describe, expect, it } from "vitest";

import { getHorizontalAutoScrollVelocity } from "./useHorizontalDragAutoScroll";

const bounds = { left: 100, right: 900 };

describe("getHorizontalAutoScrollVelocity", () => {
  it("does not scroll while the pointer is outside either edge zone", () => {
    expect(getHorizontalAutoScrollVelocity(500, bounds, 100, 800)).toBe(0);
  });

  it("scrolls left and accelerates as the pointer approaches the left edge", () => {
    const nearEdge = getHorizontalAutoScrollVelocity(110, bounds, 100, 800);
    const insideZone = getHorizontalAutoScrollVelocity(175, bounds, 100, 800);

    expect(nearEdge).toBeLessThan(insideZone);
    expect(nearEdge).toBeLessThan(0);
  });

  it("scrolls right and caps the speed outside the container", () => {
    expect(getHorizontalAutoScrollVelocity(850, bounds, 100, 800)).toBe(200);
    expect(getHorizontalAutoScrollVelocity(950, bounds, 100, 800)).toBe(800);
  });

  it("limits the edge zones for narrow containers", () => {
    const narrowBounds = { left: 0, right: 100 };

    expect(getHorizontalAutoScrollVelocity(50, narrowBounds, 96, 800)).toBe(0);
  });
});
