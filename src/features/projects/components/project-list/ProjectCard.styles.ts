import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { cursor: "pointer", mt: 2 },
  defaultDescription: {
    mt: 0.75,
    minHeight: 42,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  defaultDescriptionContainer: { mt: 2 },
  membersLeadGroup: { mt: "auto", pt: 2, borderTop: 1, borderColor: "divider" },
  memberAvatar: { width: 29, height: 29 },
  noLeadAvatar: {
    width: 29,
    height: 29,
    ml: -0.8,
    border: 2,
    borderColor: "background.paper",
    fontSize: 9,
  },
  noLead: { ms: 1 },
} satisfies Record<string, SxProps<Theme>>;
