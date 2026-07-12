import { Box, useTheme, alpha } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import type { TaskPriority } from "@features/boards/types";

type PriorityColors = {
  [key in TaskPriority]: string;
};

const getPriorityColors = (theme: Theme): PriorityColors => ({
  low: theme.palette.success.main,
  medium: theme.palette.info.main,
  high: theme.palette.warning.main,
  urgent: theme.palette.error.main,
});

export const PriorityBadge = ({
  priority,
  size = "small",
  sx,
}: {
  priority: TaskPriority;
  size?: "small" | "medium";
  sx?: SxProps<Theme>;
}) => {
  const theme = useTheme();
  const colors = getPriorityColors(theme);

  const sizeMap = {
    small: { width: 8, height: 8, fontSize: "0.7rem" },
    medium: { width: 12, height: 12, fontSize: "0.8rem" },
  };

  const priorityLabels: Record<TaskPriority, string> = {
    low: "Low",
    medium: "Medium",
    high: "High",
    urgent: "Urgent",
  };

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.5,
        ...sx,
      }}
    >
      <Box
        component="span"
        sx={{
          width: sizeMap[size].width,
          height: sizeMap[size].height,
          borderRadius: "50%",
          bgcolor: colors[priority],
          display: "inline-block",
        }}
      />
      <Box
        component="span"
        sx={{
          fontSize: sizeMap[size].fontSize,
          fontWeight: 500,
          color: colors[priority],
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {priorityLabels[priority]}
      </Box>
    </Box>
  );
};

export const PriorityDot = ({
  priority,
  size = 8,
  sx,
}: {
  priority: TaskPriority;
  size?: number;
  sx?: SxProps<Theme>;
}) => {
  const theme = useTheme();
  const colors = getPriorityColors(theme);

  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        bgcolor: colors[priority],
        flexShrink: 0,
        ...sx,
      }}
    />
  );
};

// Label colors for visual distinction
export const LabelChip = ({
  label,
  color,
  onDelete,
  size = "small",
}: {
  label: string;
  color?: string;
  onDelete?: () => void;
  size?: "small" | "medium";
}) => {
  const theme = useTheme();
  const bgColor = color || theme.palette.primary.main;

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        px: size === "small" ? 0.75 : 1,
        py: size === "small" ? 0.25 : 0.5,
        borderRadius: 1,
        fontSize: size === "small" ? "0.7rem" : "0.8rem",
        fontWeight: 500,
        bgcolor: alpha(bgColor, 0.15),
        color: bgColor,
        border: `1px solid ${alpha(bgColor, 0.3)}`,
        whiteSpace: "nowrap",
      }}
    >
      {label}
      {onDelete && (
        <Box
          component="button"
          onClick={onDelete}
          sx={{
            ml: 0.5,
            border: "none",
            bgcolor: "transparent",
            cursor: "pointer",
            p: 0,
            display: "flex",
            alignItems: "center",
            color: "inherit",
            opacity: 0.7,
            "&:hover": { opacity: 1 },
          }}
        >
          ×
        </Box>
      )}
    </Box>
  );
};

// Avatar placeholder for assignee
export const AssigneeAvatar = ({
  name,
  size = 32,
  sx,
}: {
  name?: string;
  size?: number;
  sx?: SxProps<Theme>;
}) => {
  const theme = useTheme();

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    return parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();
  };

  const getColorFromName = (name: string) => {
    const colors = [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.error.main,
      theme.palette.warning.main,
      theme.palette.info.main,
      theme.palette.success.main,
    ];
    const index = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  if (!name) {
    return (
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: "50%",
          bgcolor: alpha(theme.palette.text.disabled, 0.2),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: size * 0.4,
          fontWeight: 600,
          color: theme.palette.text.disabled,
          ...sx,
        }}
      >
        ?
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        bgcolor: getColorFromName(name),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.4,
        fontWeight: 600,
        color: "#fff",
        ...sx,
      }}
    >
      {getInitials(name)}
    </Box>
  );
};
