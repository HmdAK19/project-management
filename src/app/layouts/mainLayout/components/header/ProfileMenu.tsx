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
import { useTranslation } from "react-i18next";

import { useAuth } from "@features/auth";

import { NAMESPACES } from "../../../../i18n";
import { componentStyles } from "./ProfileMenu.styles";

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
        sx={componentStyles.root}
      >
        <Avatar sx={componentStyles.accountMenuAvatar}>
          {user?.name?.slice(0, 1)?.toUpperCase() ?? <UserRound size={16} />}
        </Avatar>
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        slotProps={{
          paper: { sx: { mt: 1, minWidth: 220, borderRadius: 3, p: 0.75 } },
        }}
      >
        <Box sx={componentStyles.userContainer}>
          <Typography variant="body2" fontWeight={900}>
            {user?.name ?? t("header.profile.user")}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {user?.email}
          </Typography>
        </Box>
        <Divider sx={componentStyles.sectionDivider} />
        <MenuItem sx={componentStyles.settingsMenuItem}>
          <ListItemIcon>
            <Settings size={17} />
          </ListItemIcon>
          <ListItemText>{t("header.profile.settings")}</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => void logout()}
          sx={componentStyles.destructiveMenuItem}
        >
          <ListItemIcon sx={componentStyles.listItemIcon}>
            <LogOut size={17} />
          </ListItemIcon>
          <ListItemText>{t("header.profile.signOut")}</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};
