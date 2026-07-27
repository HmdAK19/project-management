import type { ComponentType, ReactNode } from "react";
import { Box, Card, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { BellRing, Palette, ShieldCheck, SlidersHorizontal } from "lucide-react";
import type { SettingsSection } from "../types";

interface Props { active: SettingsSection; onChange: (section: SettingsSection) => void; labels: Record<SettingsSection, string>; ariaLabel: string; children: ReactNode; }
const items: Array<{ key: SettingsSection; icon: ComponentType<{ size?: number }> }> = [{ key: "appearance", icon: Palette }, { key: "notifications", icon: BellRing }, { key: "project", icon: SlidersHorizontal }, { key: "access", icon: ShieldCheck }];
export const SettingsShell = ({ active, onChange, labels, ariaLabel, children }: Props) => <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "250px minmax(0,1fr)", lg: "280px minmax(0,1fr)" }, gap: { xs: 2, md: 3, lg: 4 }, alignItems: "start" }}>
  <Card component="nav" aria-label={ariaLabel} sx={{ p: { xs: .75, md: 1.25 }, width: "100%", minWidth: 0, position: { md: "sticky" }, top: { md: 16 }, overflowX: { xs: "auto", md: "visible" } }}>
    <List disablePadding sx={{ display: { xs: "flex", md: "block" }, minWidth: { xs: "max-content", md: 0 } }}>{items.map(({ key, icon: Icon }) => <ListItemButton key={key} selected={active === key} onClick={() => onChange(key)} sx={{ borderRadius: 2.5, mb: { md: .5 }, px: { xs: 1.25, md: 1.75 }, minHeight: 46, gap: .5 }}><ListItemIcon sx={{ minWidth: 32, flexShrink: 0, color: active === key ? "primary.main" : "text.secondary" }}><Icon size={18}/></ListItemIcon><ListItemText sx={{ minWidth: 0 }} primary={labels[key]} primaryTypographyProps={{ fontSize: 13, fontWeight: active === key ? 800 : 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}/></ListItemButton>)}</List>
  </Card>
  <Box sx={{ minWidth: 0 }}>{children}</Box>
</Box>;
