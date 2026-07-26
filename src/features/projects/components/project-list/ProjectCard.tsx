import {
  alpha,
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  IconButton,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import {
  ArrowUpRight,
  CircleAlert,
  ListTodo,
  MoreHorizontal,
  Users,
} from "lucide-react";
import type { Project } from "@features/projects/types";
import { getProjectProgress } from "@features/projects/domain";
import { ProjectRoleBadge } from "@features/members/components";
import type { ProjectRole } from "@features/members/types";

type Props = {
  isRtl: boolean;
  project: Project;
  hasActions: boolean;
  canManageTeam: boolean;
  currentUserRole?: ProjectRole;
  onManage: (event: React.MouseEvent<HTMLElement>, project: Project) => void;
  onOpen: (project: Project) => void;
  onManageTeam: (project: Project) => void;
};

export const ProjectCard = ({
  project,
  hasActions,
  canManageTeam,
  currentUserRole,
  onManage,
  onOpen,
  onManageTeam,
}: Props) => {
  const theme = useTheme();
  const color = project.rgb || theme.palette.primary.main;
  const stats = project.stats ?? {
    totalTasks: 0,
    openTasks: 0,
    unassignedTasks: 0,
  };
  const progress = getProjectProgress(project);
  return (
    <Card
      variant="outlined"
      sx={{
        position: "relative",
        p: 2.5,
        borderRadius: 3.5,
        overflow: "hidden",
        minHeight: 295,
        display: "flex",
        flexDirection: "column",
        transition:
          "transform .22s ease, box-shadow .22s ease, border-color .22s ease",
        "&::before": {
          content: '""',
          position: "absolute",
          insetInline: 0,
          top: 0,
          height: 5,
          bgcolor: color,
        },
        "&:hover": {
          transform: "translateY(-5px)",
          borderColor: alpha(color, 0.55),
          boxShadow: `0 18px 40px ${alpha(color, 0.14)}`,
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="flex-start"
        justifyContent="space-between"
      >
        <Avatar
          variant="rounded"
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2.5,
            bgcolor: alpha(color, 0.13),
            color,
            fontWeight: 900,
            fontSize: 14,
          }}
        >
          {project.key.slice(0, 3)}
        </Avatar>
        <Stack direction="row" spacing={0.75}>
          <ProjectRoleBadge role={currentUserRole} />
          <Chip
            size="small"
            label={project.category || "Uncategorized"}
            sx={{ bgcolor: alpha(color, 0.09), color, fontWeight: 750 }}
          />
          {hasActions && (
            <Tooltip title="Project actions">
              <IconButton
                size="small"
                onClick={(event) => onManage(event, project)}
              >
                <MoreHorizontal size={19} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      </Stack>
      <Box onClick={() => onOpen(project)} sx={{ cursor: "pointer", mt: 2 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h6" fontWeight={850} noWrap>
            {project.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" fontWeight={800}>
            {project.key}
          </Typography>
        </Stack>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.75,
            minHeight: 42,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.description ||
            "A fresh workspace ready for planning and delivery."}
        </Typography>
      </Box>
      <Box sx={{ mt: 2 }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="caption" color="text.secondary">
            Delivery progress
          </Typography>
          <Typography variant="caption" fontWeight={850}>
            {progress}%
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            mt: 0.75,
            height: 7,
            borderRadius: 5,
            bgcolor: alpha(color, 0.1),
            "& .MuiLinearProgress-bar": { bgcolor: color, borderRadius: 5 },
          }}
        />
      </Box>
      <Stack direction="row" spacing={2.5} sx={{ mt: 2 }}>
        <Stack direction="row" spacing={0.6} alignItems="center">
          <ListTodo size={15} color={color} />
          <Box>
            <Typography fontWeight={850} lineHeight={1}>
              {stats.openTasks}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              open
            </Typography>
          </Box>
        </Stack>
        <Stack
          direction="row"
          spacing={0.6}
          alignItems="center"
          color={stats.unassignedTasks ? "warning.main" : "text.primary"}
        >
          <CircleAlert size={15} />
          <Box>
            <Typography fontWeight={850} lineHeight={1}>
              {stats.unassignedTasks}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              unassigned
            </Typography>
          </Box>
        </Stack>
      </Stack>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: "auto", pt: 2, borderTop: 1, borderColor: "divider" }}
      >
        <Tooltip
          title={`${project.members?.length ?? 0} members · Lead: ${project.lead?.name ?? "Not set"}`}
        >
            <Stack
              direction="row"
              alignItems="center"
              onClick={canManageTeam ? () => onManageTeam(project) : undefined}
              sx={{ cursor: canManageTeam ? "pointer" : "default" }}
          >
            {(project.members ?? []).slice(0, 3).map((member, index) => (
              <Avatar
                key={member.id}
                sx={{
                  width: 29,
                  height: 29,
                  ml: index ? -0.8 : 0,
                  border: 2,
                  borderColor: "background.paper",
                  fontSize: 9,
                  bgcolor: member.user.color,
                }}
              >
                {member.user.avatar}
              </Avatar>
            ))}
            {!project.members?.length && (
              <Avatar sx={{ width: 29, height: 29 }}>
                <Users size={14} />
              </Avatar>
            )}
            {(project.members?.length ?? 0) > 3 && (
              <Avatar
                sx={{
                  width: 29,
                  height: 29,
                  ml: -0.8,
                  border: 2,
                  borderColor: "background.paper",
                  fontSize: 9,
                }}
              >
                +{(project.members?.length ?? 0) - 3}
              </Avatar>
            )}
            <Typography variant="caption" color="text.secondary" sx={{ ms: 1 }}>
              {project.lead?.name ?? "No lead"}
            </Typography>
          </Stack>
        </Tooltip>
        <Button
          size="small"
          onClick={() => onOpen(project)}
          endIcon={<ArrowUpRight size={15} />}
        >
          Open
        </Button>
      </Stack>
    </Card>
  );
};
