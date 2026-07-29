import React from "react";

import { IconButton } from "@mui/material";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { collapseToggleStyles } from "./CollapseToggle.styles";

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
  const ExpandIcon = isRtl ? ChevronLeft : ChevronRight;
  const CollapseIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <IconButton
      id="sidebar-collapse-toggle-btn"
      onClick={onToggle}
      title={isCollapsed ? expandTitle : collapseTitle}
      sx={collapseToggleStyles(isRtl)}
    >
      {isCollapsed ? <ExpandIcon size={13} /> : <CollapseIcon size={13} />}
    </IconButton>
  );
};
