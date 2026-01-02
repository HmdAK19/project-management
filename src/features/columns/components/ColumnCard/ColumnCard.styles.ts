import { Paper, styled } from "@mui/material";

type Props = {
  width?: number | string;
  height?: number | string;
};

export const Root = styled(Paper)<Props>(({ width, theme }) => ({
  flex: `0 0 ${width}px`,
  width,
  minHeight: 400,
  backgroundColor: "#F8F8F8",
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(1),
  boxShadow: "none",
}));
