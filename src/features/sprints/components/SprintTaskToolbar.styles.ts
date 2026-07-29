import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" },
  search: { flex: "1 1 220px" },
  backlogSelect: { minWidth: 210 },
} satisfies Record<string, SxProps<Theme>>;
