import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";

import { useColorMode } from "@shared/hooks";

import { ColorModeProvider } from "./ColorModeProvider";

const wrapper = ({ children }: { children: ReactNode }) => (
  <ColorModeProvider>{children}</ColorModeProvider>
);

describe("ColorModeProvider", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("persists a mode change made without the transition animation", () => {
    const { result, unmount } = renderHook(() => useColorMode(), { wrapper });

    act(() => result.current.toggleColorMode());

    expect(result.current.mode).toBe("dark");
    expect(localStorage.getItem("color-mode")).toBe("dark");

    unmount();

    const remounted = renderHook(() => useColorMode(), { wrapper });
    expect(remounted.result.current.mode).toBe("dark");
  });
});
