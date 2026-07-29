import { alpha, type Theme } from "@mui/material/styles";

export const CssBaseline = (theme: Theme) => {
  const scrollbarThumb = alpha(theme.palette.text.secondary, 0.32);
  const scrollbarThumbHover = alpha(theme.palette.text.secondary, 0.52);
  const scrollbarThumbActive = alpha(theme.palette.primary.main, 0.68);
  const scrollbarTrack = alpha(theme.palette.divider, 0.14);

  return {
    MuiCssBaseline: {
      styleOverrides: {
        "*": {
          margin: 0,
          padding: 0,
          boxSizing: "border-box",
          scrollbarWidth: "thin",
          scrollbarColor: "var(--scrollbar-thumb) var(--scrollbar-track)",
        },
        ":root": {
          "--full-height": "100vh",
          "--scrollbar-size": "10px",
          "--scrollbar-thumb": scrollbarThumb,
          "--scrollbar-thumb-hover": scrollbarThumbHover,
          "--scrollbar-thumb-active": scrollbarThumbActive,
          "--scrollbar-track": scrollbarTrack,
          "--scrollbar-radius": "999px",
        },
        "@supports (height: 100dvh)": {
          ":root": {
            "--full-height": "100dvh",
          },
        },
        "@media (pointer: coarse)": {
          ":root": {
            "--scrollbar-size": "8px",
          },
        },
        "*::-webkit-scrollbar": {
          width: "var(--scrollbar-size)",
          height: "var(--scrollbar-size)",
        },
        "*::-webkit-scrollbar-track": {
          backgroundColor: "var(--scrollbar-track)",
        },
        "*::-webkit-scrollbar-thumb": {
          minWidth: "32px",
          minHeight: "32px",
          border: "2px solid transparent",
          borderRadius: "var(--scrollbar-radius)",
          backgroundColor: "var(--scrollbar-thumb)",
          backgroundClip: "content-box",
        },
        "*::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "var(--scrollbar-thumb-hover)",
        },
        "*::-webkit-scrollbar-thumb:active": {
          backgroundColor: "var(--scrollbar-thumb-active)",
        },
        "*::-webkit-scrollbar-corner": {
          backgroundColor: "transparent",
        },
        "@media (forced-colors: active)": {
          "*": {
            scrollbarColor: "auto",
          },
          "*::-webkit-scrollbar-thumb": {
            backgroundColor: "ButtonText",
          },
          "*::-webkit-scrollbar-track": {
            backgroundColor: "Canvas",
          },
        },
        html: {
          width: "100%",
          height: "100%",
          WebkitOverflowScrolling: "touch",
        },
        body: {
          width: "100%",
          height: "100%",
          minWidth: 0,
          overflowX: "hidden",
          overscrollBehavior: "none",
          backgroundImage:
            theme.palette.mode === "dark"
              ? "radial-gradient(circle at 82% 0%, rgba(56,139,255,.08), transparent 32%)"
              : "radial-gradient(circle at 82% 0%, rgba(0,82,204,.055), transparent 34%)",
        },
        "#root": {
          width: "100%",
          height: "100%",
          minWidth: 0,
        },
        "img, svg, video, canvas": {
          maxWidth: "100%",
        },
        "button, input, textarea, select": {
          font: "inherit",
        },
        "::selection": {
          color: theme.palette.primary.contrastText,
          backgroundColor: alpha(theme.palette.primary.main, 0.72),
        },
        ":focus-visible": {
          outline: `2px solid ${alpha(theme.palette.primary.main, 0.8)}`,
          outlineOffset: 2,
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            scrollBehavior: "auto !important",
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
          },
        },
      },
    },
  };
};
