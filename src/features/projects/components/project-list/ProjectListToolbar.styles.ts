import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    mb: 3,
    border: 1,
    borderColor: "divider",
    borderRadius: 3,
    overflow: "visible",
  },
  cardContent: {
    py: 1.5,
    "&:last-child": { pb: 1.5 },
    display: "flex",
    gap: 2,
    alignItems: "center",
    flexWrap: "wrap",
  },
  searchPlaceholderField: {
    minWidth: { xs: "100%", sm: 310 },
    flex: 1,
    maxWidth: 500,
  },
  allCategoriesField: { minWidth: 145 },
  teamBadge: { fontWeight: 700 },
} satisfies Record<string, SxProps<Theme>>;
