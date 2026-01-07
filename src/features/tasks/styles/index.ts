import { IconButton, styled } from "@mui/material";

export const TaskActionButton = styled(IconButton)(() => ({
  opacity: 0,
  pointerEvents: "none",
  transition: "opacity 0.4s ease",
}));
