import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    px: { xs: 1.25, sm: 2, md: 3 },
    py: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 1,
    borderTop: 1,
    borderBottom: 1,
    borderColor: "divider",
    bgcolor: "background.paper",
  },
  title: { display: { xs: "none", md: "block" } },
  descriptionGroup: {
    minWidth: 0,
    flex: { xs: 1, sm: "none" },
    justifyContent: "flex-end",
  },
  ariaSelect: {
    minWidth: { xs: 0, sm: 210 },
    maxWidth: 260,
    flex: { xs: 1, sm: "none" },
  },
  selectIcon: { marginInlineEnd: 1 },
  statusBadge: { fontWeight: 700 },
} satisfies Record<string, SxProps<Theme>>;
