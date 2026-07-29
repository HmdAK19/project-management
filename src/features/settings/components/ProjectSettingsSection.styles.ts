import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  feedback: { mt: 2 },
  formGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
    gap: 2,
    mt: 2.5,
  },
  descriptionField: { gridColumn: { sm: "1 / -1" } },
  colorField: { width: 150 },
  saveAction: { mt: 3 },
} satisfies Record<string, SxProps<Theme>>;
