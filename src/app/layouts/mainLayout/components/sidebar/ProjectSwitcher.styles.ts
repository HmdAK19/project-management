import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    width: 36,
    height: 36,
    borderRadius: 2,
    border: 1,
    borderColor: "divider",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "11px",
    cursor: "pointer",
    bgcolor: "background.paper",
    color: "primary.main",
    transition: "all 200ms",
    "&:hover": { bgcolor: "action.hover", borderColor: "primary.main" },
  },
  helperText: { fontSize: "10px", fontWeight: "bold", color: "text.secondary" },
  filterSelect: {
    width: "100%",
    fontSize: "12px",
    fontWeight: "bold",
    bgcolor: "background.paper",
    "& .MuiSelect-select": { py: "6px" },
  },
  actionMenuItem: { fontSize: "12px" },
} satisfies Record<string, SxProps<Theme>>;
