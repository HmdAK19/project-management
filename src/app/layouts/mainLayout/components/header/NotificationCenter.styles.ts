import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { width: 36, height: 36, borderRadius: 2.5, color: "text.secondary" },
  titleContainer: {
    p: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  markReadButton: { fontSize: 10 },
} satisfies Record<string, SxProps<Theme>>;
