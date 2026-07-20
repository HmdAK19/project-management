import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Sparkles } from "lucide-react";
import { BurndownPreview } from "./BurndownPreview";

export const ShowcasePanel: React.FC = () => (
  <Box
    sx={{
      gridColumn: { lg: "span 5" },
      display: { xs: "none", lg: "flex" },
      flexDirection: "column",
      justifyContent: "space-between",
      p: 5,
      position: "relative",
      overflow: "hidden",
      minHeight: "100%",
      background: "linear-gradient(145deg, #172554 0%, #1E3A8A 38%, #312E81 72%, #4C1D95 100%)",
    }}
  >
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        opacity: 0.075,
        backgroundImage: "radial-gradient(#fff 1.2px, transparent 1px)",
        backgroundSize: "16px 16px",
        pointerEvents: "none",
      }}
    />

    <Stack spacing={2} sx={{ position: "relative", zIndex: 10 }}>
      <Box
        sx={{
          alignSelf: "flex-start",
          bgcolor: "rgba(255,255,255,.09)",
          border: "1px solid rgba(255,255,255,.16)",
          px: 2,
          py: 0.5,
          borderRadius: "10px",
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Sparkles size={12} style={{ color: "#fbbf24" }} />
          <Typography
            variant="caption"
            sx={{
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "rgba(255,255,255,.88)",
            }}
          >
            Jira IntelliBoard 2.5
          </Typography>
        </Stack>
      </Box>

      <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, lineHeight: 1.25, color: "white", letterSpacing: "-.02em" }}>
        Plan with clarity. Deliver with confidence.
      </Typography>
      <Typography
        variant="caption"
        sx={{
          lineHeight: 1.5,
          fontWeight: 500,
          color: "rgba(255,255,255,.68)",
        }}
      >
        One focused workspace for sprint planning, visual collaboration and actionable delivery insights.
      </Typography>
    </Stack>

    <BurndownPreview />

    <Typography
      variant="caption"
      sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 700 }}
    >
      © {new Date().getFullYear()} - Developed with high-contrast UI design
      principles.
    </Typography>
  </Box>
);
