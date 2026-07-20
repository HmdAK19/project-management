import { useState } from "react";
import { Button, ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import { Bug, CalendarPlus, ChevronDown, ListPlus, Plus, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@shared/constants/routes";
import { useLanguage } from "@shared/hooks/useLanguage";

interface Props { projectId?: string; onCreateTask: () => void; }
export const QuickCreateMenu = ({ projectId, onCreateTask }: Props) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); const navigate = useNavigate(); const { lang } = useLanguage(); const fa = lang === "fa";
  const close = () => setAnchor(null);
  const run = (action: () => void) => { close(); action(); };
  return <>
    <Button variant="contained" onClick={(event) => setAnchor(event.currentTarget)} startIcon={<Plus size={16}/>} endIcon={<ChevronDown size={14}/>} sx={{ height: 36, px: { xs: 1.25, md: 2 }, borderRadius: 2.5, fontSize: 12, fontWeight: 900, whiteSpace: "nowrap", boxShadow: "0 8px 18px -10px rgba(37,99,235,.8)" }} aria-haspopup="menu" aria-expanded={Boolean(anchor)}>
      <span>{fa ? "ایجاد" : "Create"}</span>
    </Button>
    <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={close} slotProps={{ paper: { sx: { mt: 1, minWidth: 220, borderRadius: 3, p: .75 } } }}>
      <MenuItem onClick={() => run(onCreateTask)} sx={{ borderRadius: 2 }}><ListItemIcon><ListPlus size={18}/></ListItemIcon><ListItemText>{fa ? "وظیفه جدید" : "New task"}</ListItemText></MenuItem>
      <MenuItem disabled={!projectId} onClick={() => projectId && run(() => navigate(ROUTES.PROJECT_ISSUES(projectId)))} sx={{ borderRadius: 2 }}><ListItemIcon><Bug size={18}/></ListItemIcon><ListItemText>{fa ? "ثبت باگ" : "Report bug"}</ListItemText></MenuItem>
      <MenuItem disabled={!projectId} onClick={() => projectId && run(() => navigate(ROUTES.PROJECT_SPRINTS(projectId)))} sx={{ borderRadius: 2 }}><ListItemIcon><CalendarPlus size={18}/></ListItemIcon><ListItemText>{fa ? "اسپرینت جدید" : "New sprint"}</ListItemText></MenuItem>
      <MenuItem disabled={!projectId} onClick={() => projectId && run(() => navigate(ROUTES.PROJECT_MEMBERS(projectId)))} sx={{ borderRadius: 2 }}><ListItemIcon><UserPlus size={18}/></ListItemIcon><ListItemText>{fa ? "دعوت عضو" : "Invite member"}</ListItemText></MenuItem>
    </Menu>
  </>;
};
