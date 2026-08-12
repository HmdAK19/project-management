import { describe, expect, it } from "vitest";

import { FONT_FAMILIES, getFontFamily } from "./fontFamilies";

describe("getFontFamily", () => {
  it.each([
    ["fa", FONT_FAMILIES.persian],
    ["en", FONT_FAMILIES.latin],
  ] as const)("selects the correct family for %s", (language, expected) => {
    expect(getFontFamily(language)).toBe(expected);
  });
});
