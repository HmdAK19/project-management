import { Fragment, useEffect, useRef } from "react";
import { Avatar, Box, Chip, LinearProgress, Stack, Tooltip, Typography, useTheme } from "@mui/material";
import { ChevronDown, Flag, Layers3 } from "lucide-react";
import type { TimelineItem, TimelineRange, TimelineScale } from "@features/timeline/types";
import { differenceInDays, groupTimelineItems, startOfDay } from "@features/timeline/domain/timeline";

const SIDEBAR = 310;
const cellWidth: Record<TimelineScale, number> = { day: 52, week: 24, month: 12 };
const colors = { low: "#64748b", medium: "#3b82f6", high: "#f59e0b", urgent: "#ef4444" };
interface Props { items: TimelineItem[]; range: TimelineRange; scale: TimelineScale; scrollToken: number; }

export const TimelineBoard = ({ items, range, scale, scrollToken }: Props) => {
  const theme = useTheme(); const viewport = useRef<HTMLDivElement>(null); const width = cellWidth[scale]; const groups = groupTimelineItems(items); const todayOffset = differenceInDays(startOfDay(new Date()), range.start) * width;
  useEffect(() => { if (viewport.current) viewport.current.scrollLeft = Math.max(0, todayOffset - viewport.current.clientWidth / 2); }, [scrollToken, todayOffset]);
  const timelineWidth = range.days.length * width;
  return (
    <Box ref={viewport} sx={{ overflow: "auto", maxHeight: "calc(100vh - 285px)", minHeight: 430, position: "relative", scrollbarColor: `${theme.palette.divider} transparent` }}>
      <Box sx={{ minWidth: SIDEBAR + timelineWidth, position: "relative" }}>
        <Box sx={{ display: "grid", gridTemplateColumns: `${SIDEBAR}px ${timelineWidth}px`, position: "sticky", top: 0, zIndex: 5, bgcolor: "background.paper", borderBottom: 1, borderColor: "divider", height: 64 }}>
          <Box sx={{ px: 2.25, display: "flex", alignItems: "center", borderRight: 1, borderColor: "divider" }}><Typography variant="caption" fontWeight={800} color="text.secondary" letterSpacing=".08em">WORK ITEM</Typography></Box>
          <Box sx={{ display: "flex" }}>{range.days.map((day, index) => { const monthChange = index === 0 || day.getMonth() !== range.days[index - 1]?.getMonth(); return <Box key={day.toISOString()} sx={{ width, flexShrink: 0, textAlign: "center", borderRight: 1, borderColor: "divider", pt: .8, bgcolor: day.getDay() === 0 || day.getDay() === 6 ? "action.hover" : "transparent" }}><Typography variant="caption" color="text.secondary" sx={{ display: "block", height: 18, fontSize: 10 }}>{monthChange ? day.toLocaleDateString("en", { month: "short" }) : ""}</Typography><Typography variant="body2" fontWeight={day.toDateString() === new Date().toDateString() ? 800 : 600} color={day.toDateString() === new Date().toDateString() ? "primary.main" : "text.primary"}>{day.getDate()}</Typography></Box>; })}</Box>
        </Box>
        <Box sx={{ position: "absolute", left: SIDEBAR + todayOffset + width / 2, top: 0, bottom: 0, width: 2, bgcolor: "primary.main", zIndex: 4, pointerEvents: "none", "&::before": { content: '""', position: "absolute", top: 57, left: -4, width: 10, height: 10, borderRadius: "50%", bgcolor: "primary.main" } }} />
        {groups.map((group) => <Fragment key={group.id}>
          <Box sx={{ display: "grid", gridTemplateColumns: `${SIDEBAR}px ${timelineWidth}px`, height: 42, bgcolor: "action.hover", borderBottom: 1, borderColor: "divider" }}><Stack direction="row" alignItems="center" spacing={1} sx={{ px: 2, position: "sticky", left: 0, zIndex: 3, bgcolor: "action.hover", borderRight: 1, borderColor: "divider" }}><ChevronDown size={15} /><Layers3 size={16} /><Typography variant="body2" fontWeight={800}>{group.name}</Typography><Chip label={group.tasks.length} size="small" sx={{ height: 20 }} /></Stack><Box /></Box>
          {group.tasks.map((task) => { const left = differenceInDays(task.start, range.start) * width; const barWidth = Math.max(width * .85, (differenceInDays(task.end, task.start) + 1) * width - 8); return <Box key={task.id} sx={{ display: "grid", gridTemplateColumns: `${SIDEBAR}px ${timelineWidth}px`, height: 64, borderBottom: 1, borderColor: "divider", "&:hover": { bgcolor: "action.hover" } }}>
            <Stack direction="row" alignItems="center" spacing={1.25} sx={{ px: 2, position: "sticky", left: 0, zIndex: 3, bgcolor: "background.paper", borderRight: 1, borderColor: "divider" }}><Avatar sx={{ width: 30, height: 30, fontSize: 11, bgcolor: task.assignee ? "primary.main" : "action.disabledBackground" }}>{task.assignee?.split(" ").map((part) => part[0]).join("").slice(0, 2) ?? "—"}</Avatar><Box sx={{ minWidth: 0, flex: 1 }}><Typography variant="body2" fontWeight={700} noWrap>{task.title}</Typography><Stack direction="row" spacing={.75} alignItems="center"><Typography variant="caption" color="text.secondary">{task.key}</Typography><Flag size={11} color={colors[task.priority]} /><Typography variant="caption" color="text.secondary">{task.progress}%</Typography></Stack></Box></Stack>
            <Box sx={{ position: "relative", backgroundImage: `repeating-linear-gradient(to right, transparent 0, transparent ${width - 1}px, ${theme.palette.divider} ${width - 1}px, ${theme.palette.divider} ${width}px)` }}><Tooltip arrow title={<Box><Typography variant="subtitle2">{task.title}</Typography><Typography variant="caption">{task.start.toLocaleDateString()} → {task.end.toLocaleDateString()} · {task.progress}% complete</Typography></Box>}><Box sx={{ position: "absolute", left: left + 4, top: 13, width: barWidth, height: 38, borderRadius: 2, bgcolor: `${colors[task.priority]}22`, border: `1px solid ${colors[task.priority]}66`, overflow: "hidden", cursor: "pointer", transition: "transform .18s, box-shadow .18s", "&:hover": { transform: "translateY(-2px)", boxShadow: 3 } }}><LinearProgress variant="determinate" value={task.progress} sx={{ height: "100%", opacity: .18, bgcolor: "transparent", "& .MuiLinearProgress-bar": { bgcolor: colors[task.priority] } }} /><Typography variant="caption" fontWeight={800} sx={{ position: "absolute", inset: 0, px: 1.25, display: "flex", alignItems: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "text.primary" }}>{task.title}</Typography></Box></Tooltip></Box>
          </Box>; })}
        </Fragment>)}
      </Box>
    </Box>
  );
};
