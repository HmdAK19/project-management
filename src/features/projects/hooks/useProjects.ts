import { useProjectsList } from "@features/projects/hooks/useProjectsList";

export const useProjects = () => {
  const { data, isLoading, error } = useProjectsList();

  return {
    projects: data || [],
    isLoading,
    error,
  };
};
