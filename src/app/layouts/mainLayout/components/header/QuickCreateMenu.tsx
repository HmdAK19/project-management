import { useState } from "react";

import {
  Button,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Bug,
  CalendarPlus,
  ChevronDown,
  ListPlus,
  Plus,
  UserPlus,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { useProjectAuthorization } from "@features/members";
import { ROUTES } from "@shared/constants";

import { NAMESPACES } from "../../../../i18n";
import { componentStyles } from "./QuickCreateMenu.styles";

interface Props {
  projectId?: string;
  onCreateTask: () => void;
}

export const QuickCreateMenu = ({ projectId, onCreateTask }: Props) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();
  const { t } = useTranslation(NAMESPACES.layout);
  const authorization = useProjectAuthorization(projectId ?? "");

  const close = () => setAnchor(null);

  const run = (action: () => void) => {
    close();
    action();
  };

  const openProjectPage = (buildPath: (id: string) => string) => {
    if (projectId) run(() => navigate(buildPath(projectId)));
  };

  const handleCreate = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!projectId) {
      navigate(ROUTES.PROJECT_LIST);
      return;
    }
    setAnchor(event.currentTarget);
  };

  return (
    <>
      <Button
        variant="contained"
        onClick={handleCreate}
        startIcon={<Plus size={16} />}
        endIcon={projectId ? <ChevronDown size={14} /> : undefined}
        aria-haspopup={projectId ? "menu" : undefined}
        aria-expanded={projectId ? Boolean(anchor) : undefined}
        sx={componentStyles.root}
      >
        {projectId
          ? t("header.quickCreate.create")
          : t("header.quickCreate.getStarted")}
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        slotProps={{
          paper: { sx: { mt: 1, minWidth: 220, borderRadius: 3, p: 0.75 } },
        }}
      >
        <MenuItem
          onClick={() => run(onCreateTask)}
          sx={componentStyles.taskMenuItem}
        >
          <ListItemIcon>
            <ListPlus size={18} />
          </ListItemIcon>
          <ListItemText>{t("header.quickCreate.task")}</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => openProjectPage(ROUTES.PROJECT_ISSUES)}
          sx={componentStyles.taskMenuItem}
        >
          <ListItemIcon>
            <Bug size={18} />
          </ListItemIcon>
          <ListItemText>{t("header.quickCreate.bug")}</ListItemText>
        </MenuItem>
        {authorization.can("sprint.manage") && (
          <MenuItem
            onClick={() => openProjectPage(ROUTES.PROJECT_SPRINTS)}
            sx={componentStyles.taskMenuItem}
          >
            <ListItemIcon>
              <CalendarPlus size={18} />
            </ListItemIcon>
            <ListItemText>{t("header.quickCreate.sprint")}</ListItemText>
          </MenuItem>
        )}
        {authorization.can("member.manage") && (
          <MenuItem
            onClick={() => openProjectPage(ROUTES.PROJECT_MEMBERS)}
            sx={componentStyles.taskMenuItem}
          >
            <ListItemIcon>
              <UserPlus size={18} />
            </ListItemIcon>
            <ListItemText>{t("header.quickCreate.member")}</ListItemText>
          </MenuItem>
        )}
      </Menu>
    </>
  );
};
