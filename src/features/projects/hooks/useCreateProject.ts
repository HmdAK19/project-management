import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import { createProject } from "@features/projects/services";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  GetProjectsResponse,
  Project,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async ({
    data: newProject,
  }: CreateProjectRequest) => {
    await queryClient.cancelQueries({ queryKey: ["projects"] });

    const previousProjects = queryClient.getQueryData<
      InfiniteData<GetProjectsResponse>
    >(["projects"]);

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

    queryClient.setQueryData<InfiniteData<GetProjectsResponse>>(
      ["projects"],
      (old) => {
        if (!old) return old;

        return {
          ...old,
          pages: [
            {
              ...old.pages[0],
              data: [optimisticProject, ...old.pages[0].data],
            },
            ...old.pages.slice(1),
          ],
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
    { options }: CreateProjectRequest
  ) => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    options?.onSuccess?.();
  };

  return useMutation<CreateProjectResponse, ApiError, CreateProjectRequest>({
    mutationFn: createProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
  });
};
