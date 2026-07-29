import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: { mb: 3 },
  createWorkspace: { fontWeight: 900, letterSpacing: ".14em" },
  primaryCreateWorkspace: { mt: 0.5 },
  signUpTitle: { mt: 0.75, fontSize: 13 },
  submitButton: {
    mt: 3,
    minHeight: 50,
    fontSize: "1rem",
    borderRadius: 2.75,
    fontWeight: 900,
    background:
      "linear-gradient(100deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
    boxShadow: "0 14px 28px -12px rgba(79,70,229,.65)",
    "&:hover": {
      boxShadow: "0 18px 34px -12px rgba(79,70,229,.75)",
      transform: "translateY(-1px)",
    },
    textTransform: "none",
  },
} satisfies Record<string, SxProps<Theme>>;
