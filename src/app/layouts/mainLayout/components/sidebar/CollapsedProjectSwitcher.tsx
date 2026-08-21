import { useState } from "react";

import {
  Box,
  ButtonBase,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";

import type { Project } from "@features/projects/types";

import { componentStyles } from "./ProjectSwitcher.styles";
import { ProjectOptionContent } from "./ProjectOptionContent";

interface CollapsedProjectSwitcherProps {
  isRtl: boolean;
  projects: Project[];
  activeProject: Project | null;
  activeProjectLabel: string;
  onSelectProject: (id: string) => void;
  onAfterSelect: () => void;
}

export const CollapsedProjectSwitcher = ({
  isRtl,
  projects,
  activeProject,
  activeProjectLabel,
  onSelectProject,
  onAfterSelect,
}: CollapsedProjectSwitcherProps) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const accessibleName = activeProject
    ? `${activeProjectLabel}: ${activeProject.name}`
    : activeProjectLabel;

  const selectProject = (projectId: string) => {
    setAnchor(null);
    onSelectProject(projectId);
    onAfterSelect();
  };

  return (
    <>
      <Tooltip title={accessibleName} placement={isRtl ? "left" : "right"}>
        <ButtonBase
          id="sidebar-project-avatar"
          aria-label={accessibleName}
          aria-haspopup="menu"
          aria-expanded={Boolean(anchor)}
          onClick={(event) => setAnchor(event.currentTarget)}
          sx={componentStyles.collapsedTrigger}
        >
          <Box
            sx={{
              ...componentStyles.collapsedKey,
              borderColor: activeProject?.rgb || "primary.main",
              color: activeProject?.rgb || "primary.main",
            }}
          >
            {activeProject?.key || "PR"}
          </Box>
          <Typography component="span" sx={componentStyles.collapsedName}>
            {activeProject?.name || activeProjectLabel}
          </Typography>
          <Box
            component="span"
            sx={{
              ...componentStyles.activeDot,
              bgcolor: activeProject?.rgb || "primary.main",
            }}
          />
        </ButtonBase>
      </Tooltip>

      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{
          vertical: "center",
          horizontal: isRtl ? "left" : "right",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: isRtl ? "right" : "left",
        }}
        slotProps={{ paper: { sx: componentStyles.projectMenu } }}
      >
        <Typography sx={componentStyles.menuLabel}>
          {activeProjectLabel}
        </Typography>
        {projects.map((project) => {
          const selected = project.id === activeProject?.id;
          return (
            <MenuItem
              key={project.id}
              selected={selected}
              onClick={() => selectProject(project.id)}
              sx={componentStyles.projectMenuItem}
            >
              <ProjectOptionContent project={project} selected={selected} />
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};
