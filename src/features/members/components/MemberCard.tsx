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

import {
  getMemberCapacity,
  getMemberOpenWork,
} from "@features/members/domain";
import type { ProjectMember, ProjectRole } from "@features/members/types";

interface Props {
  member: ProjectMember;
  disabled: boolean;
  canTransferOwnership: boolean;
  canAssignAdmin: boolean;
  onRoleChange: (role: ProjectRole) => void;
  onRemove: () => void;
  onTransferOwnership: () => void;
}

const roleLabels: Record<ProjectRole, string> = {
  OWNER: "Owner",
  ADMIN: "Admin",
  MEMBER: "Member",
  VIEWER: "Viewer",
};

export const MemberCard = ({
  member,
  disabled,
  canTransferOwnership,
  canAssignAdmin,
  onRoleChange,
  onRemove,
  onTransferOwnership,
}: Props) => {
  const openWork = getMemberOpenWork(member);
  const capacity = getMemberCapacity(member);
  const isOwner = member.role === "OWNER";

  return (
    <Card variant="outlined" sx={{ p: 2.25, borderRadius: 3 }}>
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <Avatar sx={{ width: 48, height: 48, bgcolor: member.user.color, fontWeight: 800 }}>
          {member.user.avatar}
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Typography fontWeight={800} noWrap>{member.user.name}</Typography>
            {isOwner && <Crown size={15} aria-label="Project owner" />}
          </Stack>
          <Stack direction="row" spacing={0.6} alignItems="center">
            <Mail size={12} />
            <Typography variant="caption" color="text.secondary" noWrap>
              {member.user.email}
            </Typography>
          </Stack>
        </Box>
        <Tooltip title={isOwner ? "Transfer ownership before removal" : "Remove member"}>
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

      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
        {isOwner ? (
          <Chip icon={<Crown size={14} />} label={roleLabels.OWNER} size="small" color="primary" />
        ) : (
          <Select
            size="small"
            value={member.role}
            disabled={disabled}
            renderValue={(value) => roleLabels[value as ProjectRole]}
            onChange={(event) => onRoleChange(event.target.value as ProjectRole)}
            startAdornment={member.role === "ADMIN" ? <ShieldCheck size={14} /> : undefined}
            sx={{ height: 32, fontSize: 12, fontWeight: 700, gap: 0.5 }}
          >
            {(canAssignAdmin || member.role === "ADMIN") && (
              <MenuItem value="ADMIN">Admin</MenuItem>
            )}
            <MenuItem value="MEMBER">Member</MenuItem>
            <MenuItem value="VIEWER">Viewer</MenuItem>
          </Select>
        )}
        <Chip size="small" label={`${member.workload} tasks`} variant="outlined" />
      </Stack>

      {canTransferOwnership && !isOwner && (
        <Button
          size="small"
          variant="text"
          startIcon={<Crown size={15} />}
          disabled={disabled}
          onClick={onTransferOwnership}
          sx={{ mt: 1.5 }}
        >
          Make project owner
        </Button>
      )}

      <Box sx={{ mt: 2 }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="caption" color="text.secondary">Current workload</Typography>
          <Typography variant="caption" fontWeight={750}>
            {openWork} open · {member.completed} done
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={capacity}
          color={capacity >= 80 ? "warning" : "primary"}
          sx={{ mt: 0.75, height: 6, borderRadius: 4 }}
        />
      </Box>
    </Card>
  );
};
