import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    width: 32,
    height: 32,
    borderRadius: 2.25,
    background: "linear-gradient(145deg, #0B63E5 0%, #635BFF 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    color: "#ffffff",
    boxShadow: "0 8px 20px rgba(0, 82, 204, 0.28)",
    fontFamily: "Inter, system-ui",
    flexShrink: 0,
  },
  sidebarBrandSection: { minWidth: 0 },
  description: { fontWeight: 900, wordBreak: "break-all", lineHeight: 1.1 },
  descriptionText: {
    fontSize: "9px",
    fontWeight: "bold",
    color: "primary.main",
    textTransform: "uppercase",
  },
  iconAction: { display: { md: "none" } },
} satisfies Record<string, SxProps<Theme>>;
