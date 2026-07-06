import React from "react";
import { Box, Button } from "@mui/material";

interface LoginNoticeProps {
  onButtonClick: () => void;
  isLogin: boolean;
}

export const LoginNotice: React.FC<LoginNoticeProps> = ({ onButtonClick, isLogin }) => (
  <Box
    sx={{
      bgcolor: "action.hover",
      border: 1,
      borderColor: "divider",
      borderRadius: 3,
      display: "flex",
      alignItems: "flex-start",
      mb: 1,
    }}
  >
    <Button
      variant="text"
      onClick={onButtonClick}
      sx={{
        textDecoration: "underline",
        // color: theme.palette.primary.main,
        "&:hover": { opacity: 0.8 },
        borderRadius: 3,
      }}
      fullWidth
    >
      {isLogin
        ? "Don't have an account? Sign up."
        : "Already have an account? Sign in."}
    </Button>
  </Box>
);
