import { Avatar, Box, Card, Chip, Divider, Typography } from "@mui/material";
import { Clock3 } from "lucide-react";
import type { RecentWorkItem } from "@features/dashboard/types";
import { componentStyles } from "./RecentWork.styles";

interface RecentWorkProps {
  items: RecentWorkItem[];
  title: string;
  empty: string;
  statusLabels: Record<string, string>;
}
export const RecentWork = ({
  items,
  title,
  empty,
  statusLabels,
}: RecentWorkProps) => (
  <Card component="section" sx={componentStyles.root}>
    <Typography variant="h6">{title}</Typography>
    <Box sx={componentStyles.primaryRecentWorkSection}>
      {items.length === 0 ? (
        <Box sx={componentStyles.centeredContent}>
          <Clock3 size={30} />
          <Typography
            variant="body2"
            sx={componentStyles.primaryDescriptionText}
          >
            {empty}
          </Typography>
        </Box>
      ) : (
        items.map((item, index) => (
          <Box key={item.id}>
            <Box sx={componentStyles.responsiveDataGrid}>
              <Avatar sx={componentStyles.memberAvatar}>
                {item.assigneeName?.slice(0, 1) ?? "؟"}
              </Avatar>
              <Box sx={componentStyles.recentWorkSection}>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  noWrap
                  sx={componentStyles.descriptionText}
                >
                  {item.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.sprintName} · {item.assigneeName ?? "—"}
                </Typography>
              </Box>
              <Chip
                size="small"
                label={statusLabels[item.status]}
                variant="outlined"
                sx={componentStyles.statusBadge}
              />
            </Box>
            {index < items.length - 1 && <Divider />}
          </Box>
        ))
      )}
    </Box>
  </Card>
);
