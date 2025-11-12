import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import { deleteProject } from "@features/projects/services";
import type {
  DeleteProjectRequest,
  DeleteProjectResponse,
  GetProjectsResponse,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async ({ id }: DeleteProjectRequest) => {
    await queryClient.cancelQueries({ queryKey: ["projects"] });

    const previousProjects = queryClient.getQueryData<
      InfiniteData<GetProjectsResponse>
    >(["projects"]);

    queryClient.setQueryData<InfiniteData<GetProjectsResponse>>(
      ["projects"],
      (old) => {
        if (!old) return old;

        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            data: page.data.filter((p) => p.id !== id),
          })),
        };
      }
    );

    return { previousProjects };
  };

  const rollbackProjects = (context?: unknown) => {
    const ctx = context as {
      previousProjects?: InfiniteData<GetProjectsResponse>;
    };
    if (ctx?.previousProjects)
      queryClient.setQueryData(["projects"], ctx.previousProjects);
  };

  const handleSuccess = (
    _: DeleteProjectResponse,
    { options }: DeleteProjectRequest
  ) => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    options?.onSuccess?.();
  };

  return useMutation<DeleteProjectResponse, ApiError, DeleteProjectRequest>({
    mutationFn: deleteProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
  });
};
