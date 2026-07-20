import { useState } from "react";
import { Badge, Box, Button, Divider, IconButton, List, ListItem, ListItemText, Popover, Typography } from "@mui/material";
import { Bell, CheckCheck } from "lucide-react";
import { useLanguage } from "@shared/hooks/useLanguage";

export const NotificationCenter = () => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); const [read, setRead] = useState(false); const { lang } = useLanguage(); const fa = lang === "fa";
  const items = fa ? ["موعد تحویل ۲ وظیفه نزدیک است", "اسپرینت فعال ۷۸٪ پیشرفت دارد", "یک فعالیت جدید در پروژه ثبت شد"] : ["2 tasks are nearing their due date", "Active sprint is 78% complete", "A new project activity was recorded"];
  return <>
    <IconButton aria-label={fa ? "اعلان‌ها" : "Notifications"} onClick={(event) => setAnchor(event.currentTarget)} sx={{ width: 36, height: 36, borderRadius: 2.5, color: "text.secondary" }}><Badge color="error" variant="dot" invisible={read}><Bell size={18}/></Badge></IconButton>
    <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }} slotProps={{ paper: { sx: { mt: 1, width: { xs: 300, sm: 350 }, borderRadius: 3.5, overflow: "hidden" } } }}>
      <Box sx={{ p: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}><Box><Typography fontWeight={900}>{fa ? "اعلان‌ها" : "Notifications"}</Typography><Typography variant="caption" color="text.secondary">{read ? (fa ? "همه خوانده شده‌اند" : "You're all caught up") : (fa ? "۳ مورد جدید" : "3 new updates")}</Typography></Box><Button size="small" onClick={() => setRead(true)} startIcon={<CheckCheck size={15}/>} sx={{ fontSize: 10 }}>{fa ? "خواندن همه" : "Mark all read"}</Button></Box>
      <Divider/>
      <List disablePadding>{items.map((item, index) => <ListItem key={item} sx={{ px: 2, py: 1.35, bgcolor: !read && index === 0 ? "primary.lighter" : "transparent" }}><Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: index === 0 ? "primary.main" : "success.main", me: 1.5, flexShrink: 0 }}/><ListItemText primary={item} secondary={fa ? `${index + 1} ساعت پیش` : `${index + 1}h ago`} primaryTypographyProps={{ fontSize: 12, fontWeight: 700 }} secondaryTypographyProps={{ fontSize: 10 }}/></ListItem>)}</List>
    </Popover>
  </>;
};
