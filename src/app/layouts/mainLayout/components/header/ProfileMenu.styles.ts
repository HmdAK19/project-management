import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: 0.25 },
  accountMenuAvatar: {
    width: 34,
    height: 34,
    fontSize: 13,
    fontWeight: 900,
    background: "linear-gradient(135deg,#2563EB,#7C3AED)",
  },
  userContainer: { px: 1.5, py: 1 },
  sectionDivider: { my: 0.75 },
  settingsMenuItem: { borderRadius: 2 },
  destructiveMenuItem: { borderRadius: 2, color: "error.main" },
  listItemIcon: { color: "error.main" },
} satisfies Record<string, SxProps<Theme>>;
