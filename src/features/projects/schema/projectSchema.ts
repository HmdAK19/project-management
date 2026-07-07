import * as yup from "yup";
import type {
  ProjectFormValues,
  ProjectStatus,
} from "@features/projects/types";
import { NAMESPACES } from "@app/i18n";
import i18n from "@app/i18n";

const t = (key: string) =>
  i18n.t(key, { lng: i18n.language, ns: NAMESPACES.project });

export const projectSchema: yup.ObjectSchema<ProjectFormValues> = yup.object({
  name: yup.string().required(t("validation.nameRequired")),
  description: yup.string().max(500, t("validation.descriptionMax")),
  status: yup.mixed<ProjectStatus>().required(),
});
