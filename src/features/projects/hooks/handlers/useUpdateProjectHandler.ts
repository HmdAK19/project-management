import { useState } from "react";
import { useToast } from "@shared/hooks/useToast";
import type { Project, ProjectFormValues } from "@features/projects/types";
import type { ApiError } from "@/shared/api/types";
import { useUpdateProject } from "@features/projects/hooks";

export const useUpdateProjectHandler = () => {
  const { showToast } = useToast();
  const { mutateAsync: updateProjectMutate, isPending } = useUpdateProject();
  const [error, setError] = useState<Error | ApiError | unknown | null>(null);

  const updateProject = async (
    project: Project | undefined,
    data: ProjectFormValues
  ) => {
    try {
      if (!project) {
        const error = new Error("پروژه مورد نظر انتخاب نشده است");
        showToast(error.message, "error");

        setError(error);
        return;
      }

      if (!data.status) {
        const error = new Error("وضعیت پروژه نامشخص می باشد");
        showToast(error.message, "error");

        setError(error);
        return;
      }

      const requestData = {
        id: project.id,
        name: data.name,
        description: data.description,
        status: data.status,
      };
      await updateProjectMutate({
        data: requestData,
        options: {
          onSuccess: () =>
            showToast(
              `پروژه ${requestData.name} با موفقیت بروزرسانی گردید.`,
              "success"
            ),
        },
      });
    } catch (error) {
      setError(error);
    }
  };

  return {
    updateProject,
    isLoading: isPending,
    error,
  };
};
