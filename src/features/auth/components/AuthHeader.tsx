import React from "react";
import { Box, Stack, Typography } from "@mui/material";

export const AuthHeader: React.FC = () => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      borderBottom: 1,
      borderColor: "divider",
      pb: 2.5,
    }}
  >
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 3,
          bgcolor: "primary.main",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 900,
          fontSize: "22px",
          color: "#ffffff",
          boxShadow: "0 8px 16px -4px rgba(59, 130, 246, 0.25)",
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
            fontSize: "9px",
            fontWeight: 900,
            color: "text.secondary",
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
