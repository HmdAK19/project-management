import { Chip, Tooltip } from "@mui/material";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import type { ChipProps } from "@mui/material";

import type { ProjectRole } from "@features/members/types";

const rolePresentation: Record<
  ProjectRole,
  { color: ChipProps["color"] }
> = {
  OWNER: {
    color: "warning",
  },
  ADMIN: {
    color: "primary",
  },
  MEMBER: {
    color: "success",
  },
  VIEWER: {
    color: "default",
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
  const { t } = useTranslation(NAMESPACES.members);
  if (!role) return null;

  const presentation = rolePresentation[role];

  return (
    <Tooltip title={t(`roleBadge.${role}`)} arrow>
      <Chip
        size="small"
        color={presentation.color}
        variant={role === "VIEWER" ? "outlined" : "filled"}
        label={t(`roles.${role}`)}
        aria-label={t("roleBadge.aria", { role: t(`roles.${role}`) })}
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
