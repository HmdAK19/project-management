import React from 'react';
import { Box, MenuItem, Select, type SelectChangeEvent, Tooltip, Typography } from '@mui/material';
import type { Project } from '@/features/projects/types';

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
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        alignItems: isCollapsed ? 'center' : 'stretch',
      }}
    >
      {isCollapsed ? (
        <Tooltip title={`${activeProjectLabel}: ${activeProject?.name || ''}`} placement={isRtl ? 'left' : 'right'}>
          <Box
            id="sidebar-project-avatar"
            onClick={cycleToNextProject}
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              border: 1,
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '11px',
              cursor: 'pointer',
              bgcolor: 'background.paper',
              color: 'primary.main',
              transition: 'all 200ms',
              '&:hover': { bgcolor: 'action.hover', borderColor: 'primary.main' },
            }}
          >
            {activeProject?.key || 'PR'}
          </Box>
        </Tooltip>
      ) : (
        <>
          <Typography variant="caption" sx={{ fontSize: '10px', fontWeight: 'bold', color: 'text.secondary' }}>
            {activeProjectLabel}
          </Typography>
          <Select
            id="sidebar-project-select"
            value={currentProjectId}
            onChange={handleSelectChange}
            size="small"
            sx={{
              width: '100%',
              fontSize: '12px',
              fontWeight: 'bold',
              bgcolor: 'background.paper',
              '& .MuiSelect-select': { py: '6px' },
            }}
          >
            {projects.length === 0 && <MenuItem disabled value="">برای شروع یک پروژه بسازید</MenuItem>}
            {projects.map((p) => (
              <MenuItem key={p.id} value={p.id} sx={{ fontSize: '12px' }}>
                {p.key} · {p.name}
              </MenuItem>
            ))}
          </Select>
        </>
      )}
    </Box>
  );
};

export default ProjectSwitcher;
