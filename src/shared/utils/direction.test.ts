import { describe, expect, it } from "vitest";

import { getDirection } from "./direction";

describe("getDirection", () => {
  it.each([
    ["fa", "rtl"],
    ["en", "ltr"],
  ] as const)(
    "returns the expected direction for %s",
    (language, expectedDirection) => {
      expect(getDirection(language)).toBe(expectedDirection);
    },
  );
});
