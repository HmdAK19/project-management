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
        width: 420,
        height: 420,
        background: "linear-gradient(135deg, #2563EB, #06B6D4)",
        opacity: 0.13,
        borderRadius: "42% 58% 64% 36%",
        filter: "blur(110px)",
        pointerEvents: "none",
      }}
    />
    <Box
      sx={{
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 460,
        height: 460,
        background: "linear-gradient(135deg, #7C3AED, #EC4899)",
        opacity: 0.11,
        borderRadius: "61% 39% 42% 58%",
        filter: "blur(120px)",
        pointerEvents: "none",
      }}
    />
  </>
);
