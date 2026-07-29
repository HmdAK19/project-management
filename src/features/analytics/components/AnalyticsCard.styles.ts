import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: { xs: 2, md: 2.5 }, height: "100%", minWidth: 0 },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 2,
  },
  descriptionText: { mt: 0.25, fontSize: 13 },
} satisfies Record<string, SxProps<Theme>>;
