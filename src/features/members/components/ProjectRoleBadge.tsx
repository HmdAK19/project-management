import { Chip, Tooltip } from "@mui/material";
import type { ChipProps } from "@mui/material";

import type { ProjectRole } from "@features/members/types";

const rolePresentation: Record<
  ProjectRole,
  { color: ChipProps["color"]; description: string; label: string }
> = {
  OWNER: {
    color: "warning",
    label: "Owner",
    description: "Full project control, including ownership and deletion.",
  },
  ADMIN: {
    color: "primary",
    label: "Admin",
    description: "Can manage project settings, members, boards and sprints.",
  },
  MEMBER: {
    color: "success",
    label: "Member",
    description: "Can create and manage project work and documents.",
  },
  VIEWER: {
    color: "default",
    label: "Viewer",
    description: "Read-only access to this project.",
  },
};

interface ProjectRoleBadgeProps {
  role?: ProjectRole;
  compact?: boolean;
}

export const ProjectRoleBadge = ({
  role,
  compact = false,
}: ProjectRoleBadgeProps) => {
  if (!role) return null;

  const presentation = rolePresentation[role];

  return (
    <Tooltip title={presentation.description} arrow>
      <Chip
        size="small"
        color={presentation.color}
        variant={role === "VIEWER" ? "outlined" : "filled"}
        label={presentation.label}
        aria-label={`Your project role: ${presentation.label}`}
        sx={{
          height: 23,
          minWidth: compact ? 48 : undefined,
          fontSize: 10,
          fontWeight: 850,
          letterSpacing: 0.2,
          "& .MuiChip-label": { px: compact ? 0.75 : 1 },
        }}
      />
    </Tooltip>
  );
};
