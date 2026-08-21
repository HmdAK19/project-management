import { describe, expect, it } from "vitest";

import { resolveRouteTitleKey } from "./routeTitle";

describe("resolveRouteTitleKey", () => {
  it.each([
    ["/projects/42/dashboard", "metadata.pages.dashboard"],
    ["/projects/42/boards", "metadata.pages.boards"],
    ["/projects/42/boards/7", "metadata.pages.boardWorkspace"],
    ["/projects/all", "metadata.pages.projects"],
  ])("resolves %s to its configured page title", (pathname, titleKey) => {
    expect(resolveRouteTitleKey(pathname)).toBe(titleKey);
  });

  it("uses the not-found title for an unknown route", () => {
    expect(resolveRouteTitleKey("/not-found")).toBe("metadata.pages.notFound");
  });
});
