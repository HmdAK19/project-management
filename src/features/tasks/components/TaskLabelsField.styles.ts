import { alpha } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  label: { color: "text.secondary", mb: 1, display: "block" },
  inputRow: { display: "flex", gap: 1, mb: 1.5 },
  input: { flex: 1 },
  labels: { display: "flex", flexWrap: "wrap", gap: 0.5 },
} satisfies Record<string, SxProps<Theme>>;
export const getAddActionSx = (theme: Theme): SxProps<Theme> => ({
  bgcolor: alpha(theme.palette.primary.main, 0.1),
  "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.2) },
});
export const getLabelSx = (theme: Theme): SxProps<Theme> => ({
  bgcolor: alpha(theme.palette.primary.main, 0.1),
});
