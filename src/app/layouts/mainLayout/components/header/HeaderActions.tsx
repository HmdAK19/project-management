import { useRef } from "react";

import { Box, Button, IconButton, Tooltip } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Search, Sun } from "lucide-react";

import { useProjectAuthorization } from "@features/members";
import { useColorMode } from "@shared/hooks/useColorMode";
import { useLanguage } from "@shared/hooks/useLanguage";

import { CommandPalette } from "./CommandPalette";
import { componentStyles } from "./HeaderActions.styles";
import { NotificationCenter } from "./NotificationCenter";
import { ProfileMenu } from "./ProfileMenu";
import { QuickCreateMenu } from "./QuickCreateMenu";

interface Props {
  isRtl: boolean;
  projectId?: string;
  onCreateTask: () => void;
}

export const HeaderActions = ({ projectId, onCreateTask }: Props) => {
  const { lang, toggleLanguage } = useLanguage();
  const { mode, toggleColorModeWithAnimation } = useColorMode();
  const themeRef = useRef<HTMLButtonElement>(null);
  const authorization = useProjectAuthorization(projectId ?? "");

  const toggleTheme = () => {
    const rect = themeRef.current?.getBoundingClientRect();
    if (rect)
      toggleColorModeWithAnimation(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
  };

  return (
    <Box sx={componentStyles.root}>
      <CommandPalette projectId={projectId} />
      <Tooltip title={lang === "fa" ? "جست‌وجو" : "Search"}>
        <IconButton
          onClick={() =>
            window.dispatchEvent(
              new KeyboardEvent("keydown", { key: "k", ctrlKey: true }),
            )
          }
          sx={componentStyles.iconAction}
        >
          <Search size={18} />
        </IconButton>
      </Tooltip>
      <NotificationCenter />
      <Tooltip
        title={
          mode === "light"
            ? lang === "fa"
              ? "تم تاریک"
              : "Dark mode"
            : lang === "fa"
              ? "تم روشن"
              : "Light mode"
        }
      >
        <IconButton
          ref={themeRef}
          onClick={toggleTheme}
          sx={{
            display: { xs: "none", md: "inline-flex" },
            width: 36,
            height: 36,
            borderRadius: 2.5,
            color: mode === "dark" ? "warning.main" : "text.secondary",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mode}
              initial={{ rotate: -70, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 70, opacity: 0 }}
              style={{ display: "flex" }}
            >
              {mode === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </motion.span>
          </AnimatePresence>
        </IconButton>
      </Tooltip>
      <Tooltip title={lang === "fa" ? "English" : "فارسی"}>
        <Button
          size="small"
          onClick={toggleLanguage}
          sx={componentStyles.primaryAction}
        >
          {lang === "fa" ? "EN" : "FA"}
        </Button>
      </Tooltip>
      {authorization.can("task.manage") && (
        <QuickCreateMenu projectId={projectId} onCreateTask={onCreateTask} />
      )}
      <ProfileMenu />
    </Box>
  );
};
