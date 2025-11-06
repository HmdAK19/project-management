import { useQuery } from "@tanstack/react-query";
import { getProjects } from "@features/projects/services";
import type { Project } from "@features/projects/types/project.model";

export const useProjects = () => {
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
};
