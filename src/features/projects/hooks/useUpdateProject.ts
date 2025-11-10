import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@features/projects/services";
import type {
  UpdateProjectRequest,
  CreateProjectResponse,
} from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";
import { useToast } from "@/shared/hooks/useToast";

export const useUpdateProject = () => {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const handleOptimisticUpdate = async (updated: UpdateProjectRequest) => {
    await queryClient.cancelQueries({ queryKey: ["projects"] });

    const previousProjects = queryClient.getQueryData<CreateProjectResponse[]>([
      "projects",
    ]);

    queryClient.setQueryData<CreateProjectResponse[]>(
      ["projects"],
      (old = []) =>
        old.map((p) => (p.id === updated.id ? { ...p, ...updated } : p))
    );

    return { previousProjects };
  };

  const rollbackProjects = (context?: unknown) => {
    const ctx = context as {
      previousProjects?: CreateProjectResponse[];
    };
    if (ctx?.previousProjects)
      queryClient.setQueryData(["projects"], ctx.previousProjects);
  };

  const handleSuccess = (data: CreateProjectResponse) => {
    showToast("پروژه با موفقیت به‌روزرسانی شد", "success");

    queryClient.setQueryData<CreateProjectResponse[]>(
      ["projects"],
      (old = []) => old.map((p) => (p.id === data.id ? data : p))
    );
  };

  return useMutation<CreateProjectResponse, ApiError, UpdateProjectRequest>({
    mutationFn: updateProject,
    onMutate: handleOptimisticUpdate,
    onError: rollbackProjects,
    onSuccess: handleSuccess,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
