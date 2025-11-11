import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "@features/projects/services";
import type {
  CreateProjectRequest,
  CreateProjectResponse,
  Project,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";
import { useToast } from "@/shared/hooks/useToast";

export const useCreateProject = () => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const handleSuccess = () => {
    showToast("پروژه مورد نظر با موفقیت ثبت شد", "success");

    queryClient.invalidateQueries({ queryKey: ["projects"] });
  };

  const handleOptimisticUpdate = async (newProject: CreateProjectRequest) => {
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

    queryClient.setQueryData<Project[]>(
      ["projects"],
      (old = []) => [...old, optimisticProject]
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

  return useMutation<CreateProjectResponse, ApiError, CreateProjectRequest>({
    mutationFn: createProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
