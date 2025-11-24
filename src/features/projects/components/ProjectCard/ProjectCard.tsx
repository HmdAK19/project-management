import {
  CardContent,
  Typography,
  Chip,
  AvatarGroup,
  Avatar,
  IconButton,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Project } from "@features/projects/types";
import { ProjectStatusInfo } from "@features/projects/types";
import { BottomBar, StyledCard, StyledCardHeader } from "./ProjectCard.styles";

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onDetail: (project: Project) => void;
  width?: number;
  height?: number;
}

export const ProjectCard = ({
  project,
  onEdit,
  onDelete,
  onDetail,
  width,
  height,
}: ProjectCardProps) => (
  <StyledCard height={height} width={width}>
    <StyledCardHeader
      title={project.name}
      subheader={project.owner?.name}
      onClick={() => onDetail(project)}
    />
    <CardContent sx={{ flex: 1, overflow: "hidden" }}>
      <Tooltip title={project.description}>
        <Typography variant="body2" color="text.secondary">
          {project.description || "No description"}
        </Typography>
      </Tooltip>
    </CardContent>
    <AvatarGroup max={4} sx={{ mt: 1 }}>
      {project.members?.map((member) => (
        <Avatar key={member.id}>{member.user.name[0]?.toUpperCase()}</Avatar>
      ))}
    </AvatarGroup>
    <BottomBar direction="row">
      <div>
        <Tooltip title="Edit">
          <IconButton
            size="small"
            color="primary"
            onClick={() => onEdit(project)}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(project)}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </div>
      <Chip
        label={ProjectStatusInfo[project.status].label}
        color={ProjectStatusInfo[project.status].color}
        size="small"
      />
    </BottomBar>
  </StyledCard>
);
