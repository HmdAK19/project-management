import { Box, ListItemIcon, ListItemText } from "@mui/material";
import { Check } from "lucide-react";

import type { Project } from "@features/projects/types";

import { componentStyles } from "./ProjectSwitcher.styles";

interface ProjectOptionContentProps {
  project: Project;
  selected?: boolean;
  compact?: boolean;
}

export const ProjectOptionContent = ({
  project,
  selected = false,
  compact = false,
}: ProjectOptionContentProps) => (
  <Box sx={componentStyles.optionContent}>
    <Box
      sx={{
        ...(compact
          ? componentStyles.selectedProjectKey
          : componentStyles.menuProjectKey),
        bgcolor: project.rgb || "primary.main",
      }}
    >
      {project.key}
    </Box>
    <ListItemText
      sx={componentStyles.optionText}
      primary={project.name}
      secondary={compact ? undefined : project.category || project.key}
      slotProps={{
        primary: {
          noWrap: true,
          fontWeight: selected ? 800 : 650,
          fontSize: compact ? "0.75rem" : "0.82rem",
        },
        secondary: { noWrap: true, fontSize: "0.68rem" },
      }}
    />
    {selected && !compact && (
      <ListItemIcon sx={componentStyles.selectedIcon}>
        <Check size={17} />
      </ListItemIcon>
    )}
  </Box>
);
