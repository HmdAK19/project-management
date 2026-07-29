import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    "& .MuiDialog-paper": {
      m: { xs: 1, sm: 4 },
      maxHeight: { xs: "calc(100dvh - 16px)", sm: "calc(100% - 64px)" },
    },
  },
  dialogTitle: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 1,
    px: { xs: 2, sm: 3 },
  },
  dialogContent: { px: { xs: 2, sm: 3 } },
} satisfies Record<string, SxProps<Theme>>;
