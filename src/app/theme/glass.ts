import type { ColorMode } from "./types";

export const createGlassTokens = (mode: ColorMode) => {
  const isDark = mode === "dark";

  return {
    blur: "blur(22px) saturate(165%)",
    border: isDark ? "rgba(255,255,255,.105)" : "rgba(255,255,255,.72)",
    borderStrong: isDark
      ? "rgba(255,255,255,.17)"
      : "rgba(255,255,255,.94)",
    highlight: isDark
      ? "inset 0 1px 0 rgba(255,255,255,.09)"
      : "inset 0 1px 0 rgba(255,255,255,.92)",
    surface: isDark ? "rgba(15,23,42,.58)" : "rgba(255,255,255,.57)",
    surfaceStrong: isDark
      ? "rgba(15,23,42,.78)"
      : "rgba(255,255,255,.78)",
    shadow: isDark
      ? "0 18px 45px rgba(0,0,0,.24), inset 0 1px 0 rgba(255,255,255,.07)"
      : "0 18px 45px rgba(31,38,75,.10), inset 0 1px 0 rgba(255,255,255,.88)",
    shadowHover: isDark
      ? "0 24px 58px rgba(0,0,0,.34), inset 0 1px 0 rgba(255,255,255,.11)"
      : "0 24px 58px rgba(31,38,75,.15), inset 0 1px 0 rgba(255,255,255,1)",
  };
};
