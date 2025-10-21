import { useProjectsList } from "@features/projects/hooks/useProjectsList";
import { useCreateProject } from "@features/projects/hooks/useCreateProject";

export const useProjects = () => {
  const { data, isLoading, error } = useProjectsList();
  const createProject = useCreateProject();

  return {
    projects: data || [],
    isLoading,
    error,
    createProject,
  };
};
