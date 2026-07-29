import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 180,
    py: 4,
    color: "text.disabled",
  },
  empty: { mb: 1 },
  sectionFooter: {
    p: 1.25,
    pt: 0.5,
    bgcolor: "background.paper",
    borderTop: 1,
    borderColor: "divider",
  },
} satisfies Record<string, SxProps<Theme>>;
