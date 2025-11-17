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
        },
      },
    },
  };
}
