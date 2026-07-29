import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: 0 },
  titleGroup: { p: 2 },
  titleInvalidControl: { minWidth: 180 },
  statusControl: { minWidth: 140 },
  tabs: { px: 2, borderBottom: 1, borderColor: "divider" },
  documentEditorDialogSection: { p: 3, minHeight: 390 },
} satisfies Record<string, SxProps<Theme>>;
