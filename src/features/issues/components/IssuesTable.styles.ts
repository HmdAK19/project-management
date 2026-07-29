import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { maxHeight: "calc(100vh - 350px)", minHeight: 360 },
  dataColumn: { width: 120 },
  tableRow: { cursor: "pointer", "& td": { py: 1.35 } },
  summaryColumn: { minWidth: 260 },
  issuesTableSection: { mt: 0.5 },
  statusBadge: { height: 19, fontSize: 10 },
  primaryStatusBadge: { fontWeight: 700, height: 24 },
  unassignedAvatar: { width: 27, height: 27, fontSize: 10 },
  linearProgress: { opacity: 0, height: 1 },
} satisfies Record<string, SxProps<Theme>>;
