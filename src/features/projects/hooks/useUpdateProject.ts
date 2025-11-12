import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import { updateProject } from "@features/projects/services";
import type {
  UpdateProjectRequest,
  CreateProjectResponse,
  GetProjectsResponse,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async ({
    data: updatedProject,
  }: UpdateProjectRequest) => {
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
            data: page.data.map((p) =>
              p.id === updatedProject.id ? { ...p, ...updatedProject } : p
            ),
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
    _: CreateProjectResponse,
    { options }: UpdateProjectRequest
  ) => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    options?.onSuccess?.();
  };

  return useMutation<CreateProjectResponse, ApiError, UpdateProjectRequest>({
    mutationFn: updateProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
  });
};
