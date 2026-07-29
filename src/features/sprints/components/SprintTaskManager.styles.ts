import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  noMatchesContainer: {
    py: 3,
    textAlign: "center",
    border: 1,
    borderStyle: "dashed",
    borderColor: "divider",
    borderRadius: 2,
  },
} satisfies Record<string, SxProps<Theme>>;
