import { useEffect, useMemo, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Typography,
} from "@mui/material";
import {
  Activity,
  BarChart3,
  CalendarRange,
  FolderKanban,
  Kanban,
  Search,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useProjectAuthorization } from "@features/members";
import { ROUTES } from "@shared/constants/routes";

import { componentStyles } from "./CommandPalette.styles";

interface Props {
  projectId?: string;
}

export const CommandPalette = ({ projectId }: Props) => {
  const navigate = useNavigate();
  const { t } = useTranslation(NAMESPACES.layout);
  const authorization = useProjectAuthorization(projectId ?? "");
  const canManageMembers = authorization.can("member.manage");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const items = useMemo(
    () =>
      projectId
        ? [
            {
              label: t("header.command.dashboard"),
              hint: t("header.command.overview"),
              icon: <FolderKanban size={18} />,
              path: ROUTES.PROJECT_DASHBOARD(projectId),
            },
            {
              label: t("header.command.board"),
              hint: t("header.command.workflow"),
              icon: <Kanban size={18} />,
              path: ROUTES.PROJECT_BOARDS(projectId),
            },
            {
              label: t("header.command.sprints"),
              hint: t("header.command.delivery"),
              icon: <CalendarRange size={18} />,
              path: ROUTES.PROJECT_SPRINTS(projectId),
            },
            {
              label: t("header.command.analytics"),
              hint: t("header.command.performance"),
              icon: <BarChart3 size={18} />,
              path: ROUTES.PROJECT_ANALYTICS(projectId),
            },
            ...(canManageMembers
              ? [
                  {
                    label: t("header.command.members"),
                    hint: t("header.command.access"),
                    icon: <Users size={18} />,
                    path: ROUTES.PROJECT_MEMBERS(projectId),
                  },
                ]
              : []),
            {
              label: t("header.command.activity"),
              hint: t("header.command.changes"),
              icon: <Activity size={18} />,
              path: ROUTES.PROJECT_ACTIVITY(projectId),
            },
          ]
        : [],
    [canManageMembers, projectId, t],
  );

  const filtered = items.filter((item) =>
    `${item.label} ${item.hint}`.toLowerCase().includes(query.toLowerCase()),
  );

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
    setQuery("");
  };

  return (
    <>
      <Button
        variant="outlined"
        onClick={() => setOpen(true)}
        startIcon={<Search size={16} />}
        sx={componentStyles.root}
      >
        <Box component="span" sx={componentStyles.triggerContainer}>
          {t("header.command.trigger")}
        </Box>
        <Box component="kbd" sx={componentStyles.primaryTriggerContainer}>
          Ctrl K
        </Box>
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: "hidden",
            position: "fixed",
            top: { xs: 16, sm: "12vh" },
            m: 0,
          },
        }}
      >
        <DialogContent sx={componentStyles.dialogContent}>
          <TextField
            autoFocus
            fullWidth
            placeholder={t("header.command.placeholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={20} />
                  </InputAdornment>
                ),
              },
            }}
            sx={componentStyles.searchField}
          />
          <List sx={componentStyles.list}>
            {filtered.map((item) => (
              <ListItemButton
                key={item.path}
                onClick={() => go(item.path)}
                sx={componentStyles.listItemButton}
              >
                <ListItemIcon sx={componentStyles.listItemIcon}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  secondary={item.hint}
                  primaryTypographyProps={{ fontSize: 13, fontWeight: 800 }}
                  secondaryTypographyProps={{ fontSize: 11 }}
                />
              </ListItemButton>
            ))}
            {!filtered.length && (
              <Typography
                color="text.secondary"
                textAlign="center"
                sx={componentStyles.empty}
              >
                {t("header.command.empty")}
              </Typography>
            )}
          </List>
        </DialogContent>
      </Dialog>
    </>
  );
};
