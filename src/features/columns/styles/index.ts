import { IconButton, Paper, styled } from "@mui/material";
import { COLUMN_ACTION_BTN_CLASS } from "@features/columns/constants";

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
    ":hover": {
      [`& .${COLUMN_ACTION_BTN_CLASS}`]: {
        opacity: 1,
        pointerEvents: "auto",
      },
    },
  })
);

export const ColumnActionButton = styled(IconButton)(() => ({
  opacity: 0,
  pointerEvents: "none",
  transition: "opacity 0.4s ease",
}));
