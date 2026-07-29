import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { mt: 2 },
  emptyStateMessage: { py: 7, textAlign: "center" },
  responsiveDataGrid: {
    display: "grid",
    gridTemplateColumns: "34px minmax(85px,1fr) minmax(100px,2fr) auto",
    alignItems: "center",
    gap: 1.25,
    py: 1.15,
  },
  memberAvatar: {
    width: 32,
    height: 32,
    fontSize: 12,
    bgcolor: "primary.lighter",
    color: "primary.main",
    fontWeight: 800,
  },
  descriptionText: { fontSize: 13, fontWeight: 700 },
  linearProgress: {
    height: 7,
    borderRadius: 9,
    bgcolor: "action.hover",
    "& .MuiLinearProgress-bar": { borderRadius: 9 },
  },
} satisfies Record<string, SxProps<Theme>>;
