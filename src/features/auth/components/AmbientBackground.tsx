import React from "react";
import { Box } from "@mui/material";

/** Purely decorative, blurred ambient glow shapes behind the auth card. */
export const AmbientBackground: React.FC = () => (
  <>
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 320,
        height: 320,
        bgcolor: "primary.main",
        opacity: 0.12,
        borderRadius: "50%",
        filter: "blur(100px)",
        pointerEvents: "none",
      }}
    />
    <Box
      sx={{
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 380,
        height: 380,
        bgcolor: "secondary.main",
        opacity: 0.1,
        borderRadius: "50%",
        filter: "blur(100px)",
        pointerEvents: "none",
      }}
    />
  </>
);
