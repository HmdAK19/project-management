import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProject } from "@features/projects/services";
import type {
  DeleteProjectRequest,
  DeleteProjectResponse,
  Project,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  const handleSuccess = (
    response: DeleteProjectResponse,
    { options }: DeleteProjectRequest
  ) => {
    queryClient.setQueryData<Project[]>(
      ["projects"],
      (old) => old?.filter((p) => p.id !== response.id) || []
    );
    options?.onSuccess?.();
  };

  const handleOptimisticUpdate = async ({
    id,
  }: DeleteProjectRequest) => {
    await queryClient.cancelQueries({ queryKey: ["projects"] });

    const previousProjects = queryClient.getQueryData<Project[]>(["projects"]);

    queryClient.setQueryData<Project[]>(["projects"], (old) =>
      old?.filter((p) => p.id !== id)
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

  return useMutation<DeleteProjectResponse, ApiError, DeleteProjectRequest>({
    mutationFn: deleteProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
