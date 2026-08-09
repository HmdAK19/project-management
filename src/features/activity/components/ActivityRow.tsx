import { useState, type ReactNode } from "react";

import { Avatar, Box, Chip, Collapse, Stack, Typography } from "@mui/material";
import {
  CalendarRange,
  ChevronDown,
  CircleDot,
  FolderKanban,
  ListTodo,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { categoryOf } from "../domain";
import type { ActivityCategory, ActivityLog } from "../types";
import { activityRowStyles, getChevronStyle } from "./ActivityRow.styles";

const categoryConfig: Record<
  ActivityCategory,
  { color: string; icon: ReactNode }
> = {
  all: { color: "#64748b", icon: <CircleDot size={16} /> },
  task: { color: "#3b82f6", icon: <ListTodo size={16} /> },
  sprint: { color: "#8b5cf6", icon: <CalendarRange size={16} /> },
  team: { color: "#0f9d8a", icon: <Users size={16} /> },
  project: { color: "#f59e0b", icon: <FolderKanban size={16} /> },
  other: { color: "#64748b", icon: <CircleDot size={16} /> },
};

type ActivityRowProps = {
  log: ActivityLog;
  isLast: boolean;
};

export const ActivityRow = ({ log, isLast }: ActivityRowProps) => {
  const { t } = useTranslation(NAMESPACES.activity);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const category = categoryConfig[categoryOf(log)];

  const toggleDetails = () => {
    setIsDetailsOpen((currentValue) => !currentValue);
  };

  return (
    <Box sx={activityRowStyles.timelineItem(isLast)}>
      <Box sx={activityRowStyles.timelineMarker(category.color)} />

      <Box
        onClick={toggleDetails}
        sx={activityRowStyles.activityCard(category.color)}
      >
        <Stack direction="row" alignItems="flex-start" spacing={1.25}>
          <Avatar sx={activityRowStyles.userAvatar(log.user?.color)}>
            {log.user?.avatar ?? log.user?.name?.slice(0, 2) ?? "?"}
          </Avatar>

          <Box sx={activityRowStyles.activityContent}>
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
                  sx={activityRowStyles.taskKeyBadge}
                />
              )}
            </Stack>

            <Stack
              direction="row"
              spacing={0.65}
              alignItems="center"
              sx={activityRowStyles.metadataRow}
            >
              <Box sx={activityRowStyles.categoryIcon(category.color)}>
                {category.icon}
              </Box>
              <Typography variant="caption">
                {new Date(log.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Stack>
          </Box>

          <Box sx={activityRowStyles.expandButton(isDetailsOpen)}>
            <ChevronDown size={16} style={getChevronStyle(isDetailsOpen)} />
          </Box>
        </Stack>

        <Collapse in={isDetailsOpen}>
          <Box sx={activityRowStyles.detailsContainer}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={activityRowStyles.detailsText}
            >
              {log.details || t("noDetails")}
            </Typography>
          </Box>
        </Collapse>
      </Box>
    </Box>
  );
};
