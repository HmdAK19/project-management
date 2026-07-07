import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { HelpCircle, Moon, Plus, Sun } from "lucide-react";
import type { User } from "@/features/users/types";
import { useColorMode } from "@/shared/hooks/useColorMode";
import { useLanguage } from "@/shared/hooks/useLanguage";
import { NAMESPACES } from "@app/i18n";

// Consistent action-button sizing so all icons line up on one baseline.
const ACTION_ICON_SIZE = 18;

interface HeaderActionsProps {
  isRtl: boolean;
  activeUser: User | null;
  onCreateTicketClick: () => void;
}

export const HeaderActions: React.FC<HeaderActionsProps> = ({
  isRtl,
  activeUser,
  onCreateTicketClick,
}) => {
  const { t } = useTranslation(NAMESPACES.layout);
  const { lang, toggleLanguage } = useLanguage();
  const { mode: themeMode, toggleColorModeWithAnimation } = useColorMode();
  const themeBtnRef = useRef<HTMLButtonElement>(null);

  const handleThemeToggle = () => {
    if (themeBtnRef.current) {
      const rect = themeBtnRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      toggleColorModeWithAnimation(centerX, centerY);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: 1, sm: 1.5 },
        flexShrink: 0,
      }}
    >
      <Button
        id="header-create-ticket-btn"
        variant="contained"
        color="primary"
        onClick={onCreateTicketClick}
        startIcon={<Plus size={14} />}
        sx={{
          fontWeight: "bold",
          fontSize: "0.75rem",
          height: 34,
          px: { xs: 1.5, sm: 2 },
          borderRadius: 2,
          boxShadow: "none",
          whiteSpace: "nowrap",
          "&:hover": { boxShadow: "none" },
        }}
      >
        <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>
          {t("header.createTicket")}
        </Box>
      </Button>

      <Tooltip title={t("header.switchLanguage")}>
        <Button
          id="header-language-toggle-btn"
          size="small"
          variant="outlined"
          onClick={toggleLanguage}
          sx={{
            minWidth: 32,
            fontWeight: "bold",
            fontSize: "10px",
            height: 32,
            borderRadius: 2,
            borderColor: "divider",
            color: "text.primary",
            px: 1,
          }}
        >
          {lang === "fa" ? "EN" : "FA"}
        </Button>
      </Tooltip>

      <Tooltip
        title={
          themeMode === "light"
            ? t("header.themeToggleDark")
            : t("header.themeToggleLight")
        }
      >
        <IconButton
          ref={themeBtnRef}
          id="header-theme-toggle-btn"
          size="small"
          onClick={handleThemeToggle}
          sx={{
            color: themeMode === "dark" ? "warning.main" : "text.secondary",
            height: 32,
            width: 32,
            borderRadius: 2,
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={themeMode}
              initial={{ y: 20, rotate: -90, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: -20, rotate: 90, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {themeMode === "light" ? (
                <Moon size={ACTION_ICON_SIZE} />
              ) : (
                <Sun size={ACTION_ICON_SIZE} />
              )}
            </motion.div>
          </AnimatePresence>
        </IconButton>
      </Tooltip>

      <Tooltip title={t("header.helpTooltip")}>
        <IconButton
          size="small"
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            color: "text.secondary",
            height: 32,
            width: 32,
            borderRadius: 2,
          }}
        >
          <HelpCircle size={ACTION_ICON_SIZE} />
        </IconButton>
      </Tooltip>

      <Divider
        orientation="vertical"
        flexItem
        sx={{
          my: 0.5,
          display: { xs: "none", sm: "block" },
        }}
      />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          [isRtl ? "pr" : "pl"]: { xs: 0, sm: 1 },
        }}
      >
        <Avatar
          sx={{
            width: 32,
            height: 32,
            fontSize: "0.75rem",
            fontWeight: "bold",
            bgcolor: "primary.main",
          }}
        >
          {/* {activeUser?.avatar} */}
        </Avatar>
        <Typography
          variant="caption"
          sx={{
            fontWeight: "bold",
            display: { xs: "none", md: "inline-block" },
            color: "text.primary",
            whiteSpace: "nowrap",
          }}
        >
          {activeUser?.name}
        </Typography>
      </Box>
    </Box>
  );
};

export default HeaderActions;
