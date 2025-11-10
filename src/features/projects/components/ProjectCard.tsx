import {
  Card,
  CardContent,
  Typography,
  Chip,
  AvatarGroup,
  Avatar,
  IconButton,
  Tooltip,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Project } from "@features/projects/types";
import { ProjectStatusInfo } from "@features/projects/types";

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
}

export const ProjectCard = ({
  project,
  onEdit,
  onDelete,
}: ProjectCardProps) => (
  <Card
    sx={{
      transition: "all 0.3s",
      borderRadius: 3,
      "&:hover": {
        boxShadow: 5,
        transform: "translateY(-3px)",
      },
    }}
  >
    <CardContent>
      <Typography variant="h6" fontWeight={600}>
        {project.name}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {project.description || "No description"}
      </Typography>

      <Chip
        label={ProjectStatusInfo[project.status].label}
        color={ProjectStatusInfo[project.status].color}
        size="small"
        sx={{ mb: 1 }}
      />

      <AvatarGroup max={4} sx={{ mt: 1 }}>
        {project.members?.map((member) => (
          <Avatar key={member.id}>{member.user.name[0]?.toUpperCase()}</Avatar>
        ))}
      </AvatarGroup>

      <Stack direction="row" spacing={1} justifyContent="flex-end" mt={2}>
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
            onClick={() => onDelete(project.id)}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </CardContent>
  </Card>
);
