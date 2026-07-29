import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    px: 0.6,
    py: 0.15,
    borderRadius: 1,
    bgcolor: "action.hover",
    fontFamily: "monospace",
    fontSize: ".9em",
  },
  emptyContentContainer: {
    overflowWrap: "anywhere",
    "& > :first-of-type": { mt: 0 },
  },
  sectionDivider: { my: 2 },
  primaryDescriptionText: { display: "flex", gap: 1, my: 0.6, pl: 1 },
  descriptionText: {
    m: 0,
    my: 1.25,
    px: 2,
    py: 1,
    borderInlineStart: 3,
    borderColor: "primary.main",
    bgcolor: "action.hover",
    borderRadius: 1,
  },
} satisfies Record<string, SxProps<Theme>>;
