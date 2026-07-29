import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  IconButton,
  LinearProgress,
  MenuItem,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { Crown, Mail, ShieldCheck, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

import { getMemberCapacity, getMemberOpenWork } from "@features/members/domain";
import type { ProjectMember, ProjectRole } from "@features/members/types";
import { componentStyles } from "./MemberCard.styles";

interface Props {
  member: ProjectMember;
  disabled: boolean;
  canTransferOwnership: boolean;
  canAssignAdmin: boolean;
  onRoleChange: (role: ProjectRole) => void;
  onRemove: () => void;
  onTransferOwnership: () => void;
}

export const MemberCard = ({
  member,
  disabled,
  canTransferOwnership,
  canAssignAdmin,
  onRoleChange,
  onRemove,
  onTransferOwnership,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.members);
  const openWork = getMemberOpenWork(member);
  const capacity = getMemberCapacity(member);
  const isOwner = member.role === "OWNER";

  return (
    <Card variant="outlined" sx={componentStyles.root}>
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <Avatar
          sx={{
            width: 48,
            height: 48,
            bgcolor: member.user.color,
            fontWeight: 800,
          }}
        >
          {member.user.avatar}
        </Avatar>
        <Box sx={componentStyles.ownerAriaContainer}>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Typography fontWeight={800} noWrap>
              {member.user.name}
            </Typography>
            {isOwner && <Crown size={15} aria-label={t("card.ownerAria")} />}
          </Stack>
          <Stack direction="row" spacing={0.6} alignItems="center">
            <Mail size={12} />
            <Typography variant="caption" color="text.secondary" noWrap>
              {member.user.email}
            </Typography>
          </Stack>
        </Box>
        <Tooltip title={isOwner ? t("card.transferHint") : t("card.remove")}>
          <span>
            <IconButton
              size="small"
              color="error"
              disabled={disabled || isOwner}
              onClick={onRemove}
            >
              <Trash2 size={16} />
            </IconButton>
          </span>
        </Tooltip>
      </Stack>

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={componentStyles.ownerGroup}
      >
        {isOwner ? (
          <Chip
            icon={<Crown size={14} />}
            label={t("roles.OWNER")}
            size="small"
            color="primary"
          />
        ) : (
          <Select
            size="small"
            value={member.role}
            disabled={disabled}
            renderValue={(value) => t(`roles.${value as ProjectRole}`)}
            onChange={(event) =>
              onRoleChange(event.target.value as ProjectRole)
            }
            startAdornment={
              member.role === "ADMIN" ? <ShieldCheck size={14} /> : undefined
            }
            sx={componentStyles.adminSelect}
          >
            {(canAssignAdmin || member.role === "ADMIN") && (
              <MenuItem value="ADMIN">{t("roles.ADMIN")}</MenuItem>
            )}
            <MenuItem value="MEMBER">{t("roles.MEMBER")}</MenuItem>
            <MenuItem value="VIEWER">{t("roles.VIEWER")}</MenuItem>
          </Select>
        )}
        <Chip
          size="small"
          label={t("card.tasks", { count: member.workload })}
          variant="outlined"
        />
      </Stack>

      {canTransferOwnership && !isOwner && (
        <Button
          size="small"
          variant="text"
          startIcon={<Crown size={15} />}
          disabled={disabled}
          onClick={onTransferOwnership}
          sx={componentStyles.makeOwnerButton}
        >
          {t("card.makeOwner")}
        </Button>
      )}

      <Box sx={componentStyles.ownerGroup}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="caption" color="text.secondary">
            {t("card.workload")}
          </Typography>
          <Typography variant="caption" fontWeight={750}>
            {openWork} open · {member.completed} done
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={capacity}
          color={capacity >= 80 ? "warning" : "primary"}
          sx={componentStyles.linearProgress}
        />
      </Box>
    </Card>
  );
};
