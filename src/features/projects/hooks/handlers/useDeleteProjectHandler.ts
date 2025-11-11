import { useState } from "react";
import { useDeleteProject } from "@features/projects/hooks/useDeleteProject";
import { useToast } from "@/shared/hooks/useToast";
import type { ApiError } from "@/shared/api/types";
import type { Project } from "@features/projects/types";

export const useDeleteProjectHandler = () => {
  const { showToast } = useToast();
  const { mutateAsync: deleteProjectMutate, isPending } = useDeleteProject();
  const [error, setError] = useState<Error | ApiError | unknown | null>(null);

  const deleteProject = async (project: Project | undefined) => {
    try {
      if (!project?.id) {
        const error = new Error("پروژه مورد نظر انتخاب نشده است");
        showToast(error.message, "error");

        setError(error);
        return;
      }

      await deleteProjectMutate({
        id: project.id,
        options: {
          onSuccess: () =>
            showToast(`پروژه ${project.name} با موفقیت حذف گردید.`, "success"),
        },
      });
    } catch (error) {
      setError(error);
    }
  };

  return {
    deleteProject,
    isLoading: isPending,
    error,
  };
};
