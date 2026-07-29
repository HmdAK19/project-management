import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { display: "flex", gap: 1.25, alignItems: "center" },
  searchField: { mb: 1.5 },
  contentGrid: { display: "grid", gap: 0.75, maxHeight: 280, overflow: "auto" },
  flexibleContent: { flex: 1, minWidth: 0 },
  allAdded: { py: 4 },
  allAddedControl: { mt: 2 },
} satisfies Record<string, SxProps<Theme>>;
