import { useQuery } from "@tanstack/react-query";
import { projectService } from "@features/projects/services";

export const useProjectsList = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: projectService.getAll,
  });
};
