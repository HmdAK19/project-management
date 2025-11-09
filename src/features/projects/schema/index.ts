import * as yup from "yup";
import type {
  ProjectFormValues,
  ProjectStatus,
} from "@features/projects/types";

export const projectSchema: yup.ObjectSchema<ProjectFormValues> = yup.object({
  name: yup.string().required("نام پروژه الزامی است"),
  description: yup.string().max(500, "حداکثر ۵۰۰ کاراکتر مجاز است"),
  status: yup.mixed<ProjectStatus>().required(),
});
