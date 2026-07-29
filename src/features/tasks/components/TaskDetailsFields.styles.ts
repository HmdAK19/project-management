import type { SxProps, Theme } from "@mui/material/styles";
const marker = { width: 10, height: 10, borderRadius: "50%" };
export const componentStyles = {
  priorityOption: { display: "flex", alignItems: "center", gap: 1 },
  lowMarker: { ...marker, bgcolor: "success.main" },
  mediumMarker: { ...marker, bgcolor: "info.main" },
  highMarker: { ...marker, bgcolor: "warning.main" },
  urgentMarker: { ...marker, bgcolor: "error.main" },
} satisfies Record<string, SxProps<Theme>>;
