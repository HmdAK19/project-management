import React from 'react';
import { IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CollapseToggleProps {
  isCollapsed: boolean;
  isRtl: boolean;
  expandTitle: string;
  collapseTitle: string;
  onToggle: () => void;
}

export const CollapseToggle: React.FC<CollapseToggleProps> = ({
  isCollapsed,
  isRtl,
  expandTitle,
  collapseTitle,
  onToggle,
}) => {
  // In RTL the sidebar sits on the right, so the "expand" chevron points the
  // opposite way from LTR. Deriving both icons from isRtl keeps that logic
  // in one place instead of a 4-way ternary at the call site.
  const ExpandIcon = isRtl ? ChevronLeft : ChevronRight;
  const CollapseIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <IconButton
      id="sidebar-collapse-toggle-btn"
      onClick={onToggle}
      title={isCollapsed ? expandTitle : collapseTitle}
      sx={{
        display: { xs: 'none', md: 'flex' },
        position: 'absolute',
        top: 20,
        zIndex: 1300,
        width: 24,
        height: 24,
        borderRadius: '50%',
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        color: 'text.secondary',
        boxShadow: 1,
        left: isRtl ? -12 : 'auto',
        right: !isRtl ? -12 : 'auto',
        '&:hover': { bgcolor: 'action.hover', color: 'text.primary' },
      }}
    >
      {isCollapsed ? <ExpandIcon size={13} /> : <CollapseIcon size={13} />}
    </IconButton>
  );
};

export default CollapseToggle;
