import type { SxProps, Theme } from "@mui/material/styles";

interface CardStyleOptions {
  dragDisabled: boolean;
  isDragging: boolean;
}

export const getCardStyle = (
  theme: Theme,
  { dragDisabled, isDragging }: CardStyleOptions,
): SxProps<Theme> => ({
  position: "relative",
  borderRadius: 2,
  cursor: dragDisabled ? "pointer" : "grab",
  transition: theme.transitions.create(
    ["border-color", "box-shadow", "transform"],
    {
      duration: theme.transitions.duration.short,
    },
  ),
  transform: isDragging ? "rotate(3deg)" : "none",
  bgcolor: "background.paper",
  border: 1,
  borderColor: isDragging ? "primary.main" : "divider",
  "&:hover, &:focus-within": {
    borderColor: "primary.light",
    boxShadow: `0 4px 12px ${theme.palette.primary.main}26`,
    "& .task-actions": { opacity: 1, pointerEvents: "auto" },
  },
});

export const componentStyles = {
  root: {
    mb: 1.5,
  },
  cardContent: { p: 2, "&:last-child": { pb: 2 } },
  titleText: {
    fontWeight: 500,
    color: "text.primary",
    lineHeight: 1.4,
    mb: 1,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  descriptionPreviewText: {
    color: "text.secondary",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    lineHeight: 1.5,
  },
  assignToContainer: { width: 240, py: 0.75 },
  assignTo: { px: 1.5, py: 0.5, display: "block" },
  unassignedAvatar: { width: 28, height: 28, mr: 1.25, fontSize: 11 },
  actionButtonsVisibleOnHoverContainer: {
    position: "absolute",
    top: 8,
    insetInlineEnd: 8,
    display: "flex",
    gap: 0.5,
    opacity: 0,
    pointerEvents: "none",
    transition: "opacity 0.2s",
    "@media (hover: none)": {
      opacity: 1,
      pointerEvents: "auto",
    },
  },
  actionButtonsVisibleOnHoverAction: {
    color: "text.secondary",
    bgcolor: "background.paper",
    "&:hover": { color: "primary.main" },
    boxShadow: 1,
  },
  iconAction: {
    color: "text.secondary",
    bgcolor: "background.paper",
    "&:hover": { color: "error.main" },
    boxShadow: 1,
  },
} satisfies Record<string, SxProps<Theme>>;
