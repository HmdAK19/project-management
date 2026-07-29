import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "minmax(0,1fr) auto" },
    alignItems: "center",
    gap: 2,
    py: 2,
  },
  helperText: { display: "block", mt: 0.4 },
  settingRowSection: { justifySelf: { sm: "end" } },
} satisfies Record<string, SxProps<Theme>>;
