import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { display: "flex", flexDirection: "column" },
  welcomeBackContainer: { mb: 3 },
  welcomeBack: { fontWeight: 900, letterSpacing: ".14em" },
  primaryWelcomeBack: { mt: 0.5 },
  signInTitle: { mt: 0.75, fontSize: 13 },
  passwordButton: {
    minHeight: 50,
    mt: 3.5,
    fontWeight: 900,
    fontSize: "12px",
    borderRadius: 2.75,
    background:
      "linear-gradient(100deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
    boxShadow: "0 14px 28px -12px rgba(79,70,229,.65)",
    "&:hover": {
      boxShadow: "0 18px 34px -12px rgba(79,70,229,.75)",
      transform: "translateY(-1px)",
    },
  },
} satisfies Record<string, SxProps<Theme>>;
