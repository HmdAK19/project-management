import type { SxProps, Theme } from "@mui/material/styles";
export const componentStyles = {
  root: {
    width: "100%",
    maxWidth: 1320,
    mx: "auto",
    pb: 4,
    display: "grid",
    gap: 2.5,
  },
  libraryPanel: { borderRadius: 3, overflow: "hidden" },
} satisfies Record<string, SxProps<Theme>>;
