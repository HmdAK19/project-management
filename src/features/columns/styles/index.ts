import { Paper, styled } from "@mui/material";

type ColumnCardRootProps = {
  width?: number;
  alignTop?: boolean;
};

export const ColumnCardRoot = styled(Paper)<ColumnCardRootProps>(
  ({ width = 250, alignTop = false, theme }) => ({
    flex: `0 0 ${width}px`,
    alignSelf: alignTop ? "flex-start" : "stretch",
    gap: 1,
    width,
    backgroundColor: "#F8F8F8",
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(1),
    boxShadow: "none",
  })
);
