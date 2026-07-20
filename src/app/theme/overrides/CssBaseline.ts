export const CssBaseline = () => {
  return {
    MuiCssBaseline: {
      styleOverrides: {
        "*": {
          margin: 0,
          padding: 0,
          boxSizing: "border-box",
        },
        root: {
          "--full-height": "100vh",
        },
        "@supports (height: 100dvh)": {
          ":root": {
            "--full-height": "100dvh",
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
}
