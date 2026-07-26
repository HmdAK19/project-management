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
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@shared/constants/routes";
import { useLanguage } from "@shared/hooks/useLanguage";
import { useProjectAuthorization } from "@features/members/hooks";

interface Props {
  projectId?: string;
  onCreateTask: () => void;
}

export const QuickCreateMenu = ({ projectId, onCreateTask }: Props) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const authorization = useProjectAuthorization(projectId ?? "");
  const fa = lang === "fa";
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
        sx={{
          height: 36,
          px: { xs: 1.25, md: 2 },
          borderRadius: 2.5,
          fontSize: 12,
          fontWeight: 900,
          whiteSpace: "nowrap",
          boxShadow: "0 8px 18px -10px rgba(37,99,235,.8)",
        }}
      >
        {projectId ? (fa ? "ایجاد" : "Create") : (fa ? "شروع" : "Get started")}
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 220, borderRadius: 3, p: 0.75 } } }}
      >
        <MenuItem onClick={() => run(onCreateTask)} sx={{ borderRadius: 2 }}>
          <ListItemIcon><ListPlus size={18} /></ListItemIcon>
          <ListItemText>{fa ? "وظیفه جدید" : "New task"}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => openProjectPage(ROUTES.PROJECT_ISSUES)} sx={{ borderRadius: 2 }}>
          <ListItemIcon><Bug size={18} /></ListItemIcon>
          <ListItemText>{fa ? "ثبت باگ" : "Report bug"}</ListItemText>
        </MenuItem>
        {authorization.can("sprint.manage") && <MenuItem onClick={() => openProjectPage(ROUTES.PROJECT_SPRINTS)} sx={{ borderRadius: 2 }}>
          <ListItemIcon><CalendarPlus size={18} /></ListItemIcon>
          <ListItemText>{fa ? "اسپرینت جدید" : "New sprint"}</ListItemText>
        </MenuItem>}
        {authorization.can("member.manage") && <MenuItem onClick={() => openProjectPage(ROUTES.PROJECT_MEMBERS)} sx={{ borderRadius: 2 }}>
          <ListItemIcon><UserPlus size={18} /></ListItemIcon>
          <ListItemText>{fa ? "دعوت عضو" : "Invite member"}</ListItemText>
        </MenuItem>}
      </Menu>
    </>
  );
};
