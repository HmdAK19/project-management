import { useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { LogOut, Settings, ShieldCheck, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@features/auth/hooks";
import { ROUTES } from "@shared/constants/routes";
import { useLanguage } from "@shared/hooks/useLanguage";

export const ProfileMenu = () => {
  const { user, logout } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const fa = lang === "fa";
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);

  return (
    <Box>
      <IconButton
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-label={fa ? "منوی حساب" : "Account menu"}
        sx={{ p: 0.25 }}
      >
        <Avatar
          sx={{
            width: 34,
            height: 34,
            fontSize: 13,
            fontWeight: 900,
            background: "linear-gradient(135deg,#2563EB,#7C3AED)",
          }}
        >
          {user?.name?.slice(0, 1)?.toUpperCase() ?? <UserRound size={16} />}
        </Avatar>
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 220, borderRadius: 3, p: 0.75 } } }}
      >
        <Box sx={{ px: 1.5, py: 1 }}>
          <Typography variant="body2" fontWeight={900}>
            {user?.name ?? (fa ? "کاربر" : "User")}
          </Typography>
          <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
        </Box>
        <Divider sx={{ my: 0.75 }} />
        {user?.systemRole === "SYSTEM_ADMIN" && (
          <MenuItem
            onClick={() => {
              close();
              navigate(ROUTES.ADMIN_USERS);
            }}
            sx={{ borderRadius: 2 }}
          >
            <ListItemIcon><ShieldCheck size={17} /></ListItemIcon>
            <ListItemText>{fa ? "مدیریت کاربران" : "User administration"}</ListItemText>
          </MenuItem>
        )}
        <MenuItem sx={{ borderRadius: 2 }}>
          <ListItemIcon><Settings size={17} /></ListItemIcon>
          <ListItemText>{fa ? "تنظیمات حساب" : "Account settings"}</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => void logout()}
          sx={{ borderRadius: 2, color: "error.main" }}
        >
          <ListItemIcon sx={{ color: "error.main" }}><LogOut size={17} /></ListItemIcon>
          <ListItemText>{fa ? "خروج" : "Sign out"}</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};
