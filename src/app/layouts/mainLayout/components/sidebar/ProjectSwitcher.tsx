import React from "react";

import {
  Box,
  MenuItem,
  Select,
  type SelectChangeEvent,
  Typography,
} from "@mui/material";

import type { Project } from "@features/projects/types";

import { CollapsedProjectSwitcher } from "./CollapsedProjectSwitcher";
import { ProjectOptionContent } from "./ProjectOptionContent";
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
        <CollapsedProjectSwitcher
          isRtl={isRtl}
          projects={projects}
          activeProject={activeProject}
          activeProjectLabel={activeProjectLabel}
          onSelectProject={onSelectProject}
          onAfterSelect={onAfterSelect}
        />
      ) : (
        <>
          <Typography variant="caption" sx={componentStyles.helperText}>
            {activeProjectLabel}
          </Typography>
          <Select
            id="sidebar-project-select"
            value={currentProjectId}
            onChange={handleSelectChange}
            renderValue={() =>
              activeProject ? (
                <ProjectOptionContent project={activeProject} compact />
              ) : (
                activeProjectLabel
              )
            }
            size="small"
            sx={componentStyles.filterSelect}
            MenuProps={{
              slotProps: { paper: { sx: componentStyles.expandedProjectMenu } },
            }}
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
                <ProjectOptionContent
                  project={p}
                  selected={p.id === currentProjectId}
                />
              </MenuItem>
            ))}
          </Select>
        </>
      )}
    </Box>
  );
};
