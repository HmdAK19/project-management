import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: 1,
    borderColor: "divider",
    pb: 2,
  },
  edit: { fontWeight: 600 },
  dialogContent: { py: 3 },
  titleContainer: { display: "flex", flexDirection: "column", gap: 2.5 },
  placeholder: { color: "text.secondary", mb: 1.5, display: "block" },
  colorPickerContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(8, 1fr)",
    gap: 1,
  },
  preview: { fontWeight: 500 },
  dialogActions: { px: 3, pb: 3, gap: 1 },
} satisfies Record<string, SxProps<Theme>>;
