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
      p: 4.5,
      position: "relative",
      overflow: "hidden",
      background: "background.gradient",
    }}
  >
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        opacity: 0.04,
        backgroundImage: "radial-gradient(#fff 1.2px, transparent 1px)",
        backgroundSize: "16px 16px",
        pointerEvents: "none",
      }}
    />

    <Stack spacing={2} sx={{ position: "relative", zIndex: 10 }}>
      <Box
        sx={{
          alignSelf: "flex-start",
          bgcolor: "rgba(59, 130, 246, 0.15)",
          border: "1px solid rgba(147, 197, 253, 0.2)",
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
              letterSpacing: "0.05em",
            }}
          >
            Jira IntelliBoard 2.5
          </Typography>
        </Stack>
      </Box>

      <Typography variant="h5" sx={{ fontWeight: 900, mb: 1, lineHeight: 1.3 }}>
        Interactive Sprint and Process Optimization Engine
      </Typography>
      <Typography
        variant="caption"
        sx={{
          lineHeight: 1.5,
          fontWeight: 700,
        }}
      >
        Empowered with Monte Carlo simulated burndowns, interactive Kanban, and
        detailed WIP bottleneck charts.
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
