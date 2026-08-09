import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { p: 3 },
  mainContainer: {
    maxWidth: 1500,
    mx: "auto",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: { xs: 2, md: 3 },
    pb: { xs: 3, md: 5 },
  },
  titleContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    gap: 2,
  },
  primaryTitleContainer: { display: "flex", alignItems: "center", gap: 1 },
  title: { mt: 0.75, fontSize: 13 },
  introControl: { minWidth: 190 },
} satisfies Record<string, SxProps<Theme>>;
