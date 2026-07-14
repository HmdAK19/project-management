import { alpha, Avatar, Box, Card, CardActionArea, CardContent, Chip, IconButton, Stack, Tooltip, Typography, useTheme } from "@mui/material";
import { ArrowRight, CheckCircle2, MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { Project } from "@features/projects/types";

type ProjectCardProps = {
  isRtl: boolean;
  project: Project;
  onManage: (event: React.MouseEvent<HTMLElement>, project: Project) => void;
  onOpen: (project: Project) => void;
};

export const ProjectCard = ({ isRtl, project, onManage, onOpen }: ProjectCardProps) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.project);
  const color = project.rgb || theme.palette.primary.main;

  return (
    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3, overflow: "hidden", transition: "transform .2s, box-shadow .2s", "&:hover": { transform: "translateY(-2px)", boxShadow: `0 12px 28px ${alpha(color, 0.13)}` } }}>
      <CardActionArea onClick={() => onOpen(project)} sx={{ textAlign: "right" }}>
        <CardContent sx={{ display: "flex", alignItems: "center", gap: { xs: 1.5, sm: 2.5 }, py: 2.25 }}>
          <Avatar variant="rounded" sx={{ width: { xs: 46, sm: 58 }, height: { xs: 46, sm: 58 }, borderRadius: 2.5, bgcolor: color, fontWeight: 900, fontSize: { xs: 14, sm: 17 } }}>
            {project.key.slice(0, 3)}
          </Avatar>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
              <Typography variant="h6" fontWeight={800} noWrap>{project.name}</Typography>
              <Chip label={project.key} size="small" sx={{ fontWeight: 800, height: 22, bgcolor: alpha(color, 0.11), color }} />
            </Stack>
            <Typography variant="body2" color="text.secondary" noWrap>
              {project.description || project.category || t("list.defaultDescription")}
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip icon={<CheckCircle2 size={14} />} label={project.category || t("list.active")} size="small" variant="outlined" sx={{ display: { xs: "none", sm: "inline-flex" } }} />
            <Tooltip title={t("list.manage")}>
              <IconButton onClick={(event) => onManage(event, project)}><MoreHorizontal size={20} /></IconButton>
            </Tooltip>
            <ArrowRight size={19} style={{ transform: isRtl ? "rotate(180deg)" : undefined }} />
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
