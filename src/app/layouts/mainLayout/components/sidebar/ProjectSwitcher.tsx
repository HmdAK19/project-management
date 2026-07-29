import React from "react";

import {
  Box,
  MenuItem,
  Select,
  type SelectChangeEvent,
  Tooltip,
  Typography,
} from "@mui/material";

import type { Project } from "@/features/projects/types";
import { componentStyles } from "./ProjectSwitcher.styles";

interface ProjectSwitcherProps {
  isCollapsed: boolean;
  isRtl: boolean;
  projects: Project[];
  currentProjectId: string;
  activeProject: Project | null;
  activeProjectLabel: string;
  onSelectProject: (id: string) => void;
  onAfterSelect: () => void;
}

export const ProjectSwitcher: React.FC<ProjectSwitcherProps> = ({
  isCollapsed,
  isRtl,
  projects,
  currentProjectId,
  activeProject,
  activeProjectLabel,
  onSelectProject,
  onAfterSelect,
}) => {
  const cycleToNextProject = () => {
    if (!projects.length) return;
    const currentIndex = projects.findIndex((p) => p.id === currentProjectId);
    const next = projects[(currentIndex + 1) % projects.length];
    if (next) onSelectProject(next.id);
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    onSelectProject(e.target.value);
    onAfterSelect();
  };

  return (
    <Box
      id="sidebar-project-switcher"
      sx={{
        px: isCollapsed ? 1 : 2,
        py: 1.5,
        borderBottom: 1,
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
        gap: 0.5,
        alignItems: isCollapsed ? "center" : "stretch",
      }}
    >
      {isCollapsed ? (
        <Tooltip
          title={`${activeProjectLabel}: ${activeProject?.name || ""}`}
          placement={isRtl ? "left" : "right"}
        >
          <Box
            id="sidebar-project-avatar"
            onClick={cycleToNextProject}
            sx={componentStyles.root}
          >
            {activeProject?.key || "PR"}
          </Box>
        </Tooltip>
      ) : (
        <>
          <Typography variant="caption" sx={componentStyles.helperText}>
            {activeProjectLabel}
          </Typography>
          <Select
            id="sidebar-project-select"
            value={currentProjectId}
            onChange={handleSelectChange}
            size="small"
            sx={componentStyles.filterSelect}
          >
            {projects.length === 0 && (
              <MenuItem disabled value="">
                برای شروع یک پروژه بسازید
              </MenuItem>
            )}
            {projects.map((p) => (
              <MenuItem
                key={p.id}
                value={p.id}
                sx={componentStyles.actionMenuItem}
              >
                {p.key} · {p.name}
              </MenuItem>
            ))}
          </Select>
        </>
      )}
    </Box>
  );
};
