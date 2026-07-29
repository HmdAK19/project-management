import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { minWidth: 760 },
  constrainedContent: { maxWidth: 430 },
  priorityBadge: { textTransform: "capitalize" },
} satisfies Record<string, SxProps<Theme>>;
