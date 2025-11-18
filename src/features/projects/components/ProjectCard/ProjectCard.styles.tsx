import { styled } from "@mui/material/styles";
import { Card, Stack } from "@mui/material";

type Props = {
  width?: number | string;
  height?: number | string;
};

export const StyledCard = styled(Card)<Props>(({ width, height, theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: width ?? "100%",
  height: height ?? "auto",
  overflow: "hidden",
  transition: "all 0.3s",
  "&:hover": {
    boxShadow: theme.shadows[5],
    transform: "translateY(-3px)",
  },
}));

export const BottomBar = styled(Stack)(({ theme }) => ({
  justifyContent: "space-between",
  alignItems: "center",
  mt: theme.spacing(1),
}));
