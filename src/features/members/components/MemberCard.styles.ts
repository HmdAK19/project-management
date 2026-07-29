import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: 2.25, borderRadius: 3 },
  ownerAriaContainer: { flex: 1, minWidth: 0 },
  ownerGroup: { mt: 2 },
  adminSelect: { height: 32, fontSize: 12, fontWeight: 700, gap: 0.5 },
  makeOwnerButton: { mt: 1.5 },
  linearProgress: { mt: 0.75, height: 6, borderRadius: 4 },
} satisfies Record<string, SxProps<Theme>>;
