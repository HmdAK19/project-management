import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@features/projects/services";
import type {
  UpdateProjectRequest,
  CreateProjectResponse,
  Project,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  const handleSuccess = (
    _: CreateProjectResponse,
    { options }: UpdateProjectRequest
  ) => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    options?.onSuccess?.();
  };

  const handleOptimisticUpdate = async ({
    data: updatedProject,
  }: UpdateProjectRequest) => {
    await queryClient.cancelQueries({ queryKey: ["projects"] });

    const previousProjects = queryClient.getQueryData<Project[]>(["projects"]);

    queryClient.setQueryData<Project[]>(["projects"], (old = []) =>
      old.map((p) =>
        p.id === updatedProject.id ? { ...p, ...updatedProject } : p
      )
    );

    return { previousProjects };
  };

  const rollbackProjects = (context?: unknown) => {
    const ctx = context as {
      previousProjects?: Project[];
    };
    if (ctx?.previousProjects)
      queryClient.setQueryData(["projects"], ctx.previousProjects);
  };

  return useMutation<CreateProjectResponse, ApiError, UpdateProjectRequest>({
    mutationFn: updateProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
  });
};
