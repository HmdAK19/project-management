import type { ComponentType, ReactNode } from "react";

import {
  Box,
  Card,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  BellRing,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

import type { SettingsSection } from "../types";
import { componentStyles } from "./SettingsShell.styles";

interface Props {
  active: SettingsSection;
  onChange: (section: SettingsSection) => void;
  labels: Record<SettingsSection, string>;
  ariaLabel: string;
  children: ReactNode;
}
const items: Array<{
  key: SettingsSection;
  icon: ComponentType<{ size?: number }>;
}> = [
  { key: "appearance", icon: Palette },
  { key: "notifications", icon: BellRing },
  { key: "project", icon: SlidersHorizontal },
  { key: "access", icon: ShieldCheck },
];
export const SettingsShell = ({
  active,
  onChange,
  labels,
  ariaLabel,
  children,
}: Props) => (
  <Box sx={componentStyles.root}>
    <Card component="nav" aria-label={ariaLabel} sx={componentStyles.navPanel}>
      <List disablePadding sx={componentStyles.list}>
        {items.map(({ key, icon: Icon }) => (
          <ListItemButton
            key={key}
            selected={active === key}
            onClick={() => onChange(key)}
            sx={componentStyles.listItemButton}
          >
            <ListItemIcon
              sx={{
                minWidth: 32,
                flexShrink: 0,
                color: active === key ? "primary.main" : "text.secondary",
              }}
            >
              <Icon size={18} />
            </ListItemIcon>
            <ListItemText
              sx={componentStyles.listItemText}
              primary={labels[key]}
              primaryTypographyProps={{
                fontSize: 13,
                fontWeight: active === key ? 800 : 600,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Card>
    <Box sx={componentStyles.listItemText}>{children}</Box>
  </Box>
);
