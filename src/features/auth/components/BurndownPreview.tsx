import React from "react";
import { Box, Typography } from "@mui/material";

export const BurndownPreview: React.FC = () => (
  <Box
    sx={{
      my: 4,
      position: "relative",
      height: 160,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10,
    }}
  >
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "rgba(255,255,255,0.16)",
        p: 2.5,
        background: "linear-gradient(145deg, rgba(255,255,255,.12), rgba(255,255,255,.045))",
        backdropFilter: "blur(10px)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.08), 0 20px 45px rgba(2,6,23,.2)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontSize: "8px",
            fontWeight: 700,
            color: "rgba(255,255,255,0.6)",
            fontFamily: "monospace",
          }}
        >
          PROJECT BURN-DOWN
        </Typography>
        <Typography
          variant="caption"
          sx={{ fontSize: "8px", color: "success.main", fontWeight: 700 }}
        >
          ● OPTIMAL RUN
        </Typography>
      </Box>

      <svg
        viewBox="0 0 100 35"
        style={{ width: "100%", height: "80%", overflow: "visible" }}
      >
        <line
          x1="0"
          y1="5"
          x2="100"
          y2="30"
          stroke="#cbd5e1"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          opacity="0.3"
        />
        <path
          d="M 0 5 L 14 6 L 28 12 L 42 16 L 56 12 L 70 19 L 84 26 L 100 29"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 56 12 L 100 24 M 56 12 L 100 34"
          stroke="#a78bfa"
          strokeWidth="0.3"
          strokeDasharray="1 1"
          opacity="0.6"
        />
      </svg>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 1,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontSize: "9px",
            fontWeight: 800,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          Projected Capacity:
        </Typography>
        <Typography
          variant="caption"
          sx={{
            fontSize: "9px",
            fontFamily: "monospace",
            color: "#86efac",
            fontWeight: 700,
          }}
        >
          89.4% Acc.
        </Typography>
      </Box>
    </Box>
  </Box>
);
