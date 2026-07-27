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
import { LogOut, Settings, UserRound } from "lucide-react";

import { useAuth } from "@features/auth/hooks";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

export const ProfileMenu = () => {
  const { user, logout } = useAuth();
  const { t } = useTranslation(NAMESPACES.layout);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);

  return (
    <Box>
      <IconButton
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-label={t("header.profile.accountMenu")}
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
            {user?.name ?? t("header.profile.user")}
          </Typography>
          <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
        </Box>
        <Divider sx={{ my: 0.75 }} />
        <MenuItem sx={{ borderRadius: 2 }}>
          <ListItemIcon><Settings size={17} /></ListItemIcon>
          <ListItemText>{t("header.profile.settings")}</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => void logout()}
          sx={{ borderRadius: 2, color: "error.main" }}
        >
          <ListItemIcon sx={{ color: "error.main" }}><LogOut size={17} /></ListItemIcon>
          <ListItemText>{t("header.profile.signOut")}</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};
