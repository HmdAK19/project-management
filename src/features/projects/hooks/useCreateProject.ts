import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "@features/projects/services";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  Project,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  const handleSuccess = (
    _: CreateProjectResponse,
    { options }: CreateProjectRequest
  ) => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    options?.onSuccess?.();
  };

  const handleOptimisticUpdate = async ({
    data: newProject,
  }: CreateProjectRequest) => {
    await queryClient.cancelQueries({ queryKey: ["projects"] });

    const previousProjects = queryClient.getQueryData<Project[]>(["projects"]);

    const nowDate = new Date().toISOString();
    const optimisticProject: Project = {
      id: `"temp-${nowDate}"`,
      name: newProject.name,
      description: newProject.description ?? "",
      status: "ACTIVE",
      ownerId: newProject.ownerId,
      createdAt: nowDate,
      updatedAt: nowDate,
    };

    queryClient.setQueryData<Project[]>(["projects"], (old = []) => [
      ...old,
      optimisticProject,
    ]);

    return { previousProjects };
  };

  const rollbackProjects = (context?: unknown) => {
    const ctx = context as {
      previousProjects?: Project[];
    };
    if (ctx?.previousProjects)
      queryClient.setQueryData(["projects"], ctx.previousProjects);
  };

  return useMutation<CreateProjectResponse, ApiError, CreateProjectRequest>({
    mutationFn: createProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
  });
};
