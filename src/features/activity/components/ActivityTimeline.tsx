import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { Avatar, Box, Chip, Collapse, Stack, Typography } from "@mui/material";
import {
  CalendarRange,
  ChevronDown,
  CircleDot,
  FolderKanban,
  ListTodo,
  Users,
} from "lucide-react";
import { categoryOf } from "@features/activity/domain/activityView";
import type {
  ActivityCategory,
  ActivityGroup,
  ActivityLog,
} from "@features/activity/types";

const config: Record<
  ActivityCategory,
  { color: string; icon: React.ReactNode }
> = {
  all: { color: "#64748b", icon: <CircleDot size={16} /> },
  task: { color: "#3b82f6", icon: <ListTodo size={16} /> },
  sprint: { color: "#8b5cf6", icon: <CalendarRange size={16} /> },
  team: { color: "#0f9d8a", icon: <Users size={16} /> },
  project: { color: "#f59e0b", icon: <FolderKanban size={16} /> },
  other: { color: "#64748b", icon: <CircleDot size={16} /> },
};

const ActivityRow = ({
  log,
  isLast,
}: {
  log: ActivityLog;
  isLast: boolean;
}) => {
  const { t } = useTranslation(NAMESPACES.activity);
  const [open, setOpen] = useState(false);
  const meta = config[categoryOf(log)];
  return (
    <Box
      sx={{
        position: "relative",
        ps: 4,
        pb: isLast ? 0.5 : 2.25,
        "&::before": {
          content: '""',
          display: isLast ? "none" : "block",
          position: "absolute",
          insetInlineStart: 6,
          top: 22,
          bottom: -4,
          width: "1px",
          bgcolor: "divider",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          insetInlineStart: 1,
          top: 18,
          width: 11,
          height: 11,
          borderRadius: "50%",
          bgcolor: meta.color,
          border: 3,
          borderColor: "background.paper",
          boxShadow: `0 0 0 1px ${meta.color}55`,
          zIndex: 1,
        }}
      />
      <Box
        onClick={() => setOpen((value) => !value)}
        sx={{
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          p: 1.75,
          border: 1,
          borderColor: "divider",
          borderRadius: 2.5,
          bgcolor: "background.paper",
          backgroundClip: "padding-box",
          cursor: "pointer",
          transition:
            "transform .18s ease, border-color .18s ease, box-shadow .18s ease",
          "&:hover": {
            transform: "translateY(-1px)",
            borderColor: `${meta.color}65`,
            boxShadow: `0 8px 22px ${meta.color}12`,
          },
        }}
      >
        <Stack direction="row" alignItems="flex-start" spacing={1.25}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              fontSize: 11,
              bgcolor: log.user?.color,
              flexShrink: 0,
            }}
          >
            {log.user?.avatar ?? log.user?.name?.slice(0, 2) ?? "?"}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={0.75}
              alignItems="center"
              flexWrap="wrap"
            >
              <Typography variant="body2" fontWeight={800}>
                {log.user?.name ?? t("system")}
              </Typography>
              <Typography variant="body2">{log.action}</Typography>
              {log.taskKey && (
                <Chip
                  size="small"
                  label={log.taskKey}
                  color="primary"
                  variant="outlined"
                  sx={{ height: 21, fontWeight: 750 }}
                />
              )}
            </Stack>
            <Stack
              direction="row"
              spacing={0.65}
              alignItems="center"
              sx={{ mt: 0.25, color: "text.secondary" }}
            >
              <Box sx={{ display: "flex", color: meta.color }}>{meta.icon}</Box>
              <Typography variant="caption">
                {new Date(log.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Stack>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 28,
              height: 28,
              borderRadius: 1.5,
              color: "text.secondary",
              bgcolor: open ? "action.selected" : "transparent",
              flexShrink: 0,
            }}
          >
            <ChevronDown
              size={16}
              style={{
                transform: open ? "rotate(180deg)" : undefined,
                transition: "transform .2s",
              }}
            />
          </Box>
        </Stack>
        <Collapse in={open}>
          <Box
            sx={{ mt: 1.25, pt: 1.25, borderTop: 1, borderColor: "divider" }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
            >
              {log.details || t("noDetails")}
            </Typography>
          </Box>
        </Collapse>
      </Box>
    </Box>
  );
};

export const ActivityTimeline = ({ groups }: { groups: ActivityGroup[] }) => (
  <Stack spacing={2.5}>
    {groups.map((group) => (
      <Box key={group.date} sx={{ overflow: "hidden" }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mb: 1.25 }}
        >
          <Typography variant="subtitle2" fontWeight={850}>
            {group.label}
          </Typography>
          <Chip size="small" label={group.items.length} sx={{ height: 20 }} />
          <Box sx={{ height: 1, bgcolor: "divider", flex: 1 }} />
        </Stack>
        {group.items.map((log, index) => (
          <ActivityRow
            key={log.id}
            log={log}
            isLast={index === group.items.length - 1}
          />
        ))}
      </Box>
    ))}
  </Stack>
);
