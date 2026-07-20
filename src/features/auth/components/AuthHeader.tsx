import React from "react";
import { Box, Stack, Typography } from "@mui/material";

export const AuthHeader: React.FC = () => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      pb: 2,
    }}
  >
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: 46,
          height: 46,
          borderRadius: 3,
          background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 900,
          fontSize: "22px",
          color: "#ffffff",
          boxShadow: "0 10px 24px -8px rgba(79,70,229,.55)",
        }}
      >
        J
      </Box>
      <Box>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 900, lineHeight: 1.2 }}
        >
          Jira Enterprise Board
        </Typography>
        <Typography
          variant="caption"
          sx={{
            fontSize: "10px",
            fontWeight: 900,
            color: "primary.main",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Identity Guard System
        </Typography>
      </Box>
    </Stack>
  </Box>
);
