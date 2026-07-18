import * as yup from "yup";
import type { LoginRequest, RegisterRequest } from "@features/auth/types";
import { NAMESPACES } from "@app/i18n";
import i18n from "@app/i18n";

// Yup schemas must be recreated whenever the language changes so that
// validation messages reflect the active locale.
const t = (key: string) =>
  i18n.t(key, { lng: i18n.language, ns: NAMESPACES.auth });

export const loginSchema: yup.ObjectSchema<LoginRequest> = yup.object({
  email: yup.string().email(t("validation.emailInvalid")).required(t("validation.emailRequired")),
  password: yup
    .string()
    .min(8, t("validation.passwordMin"))
    .required(t("validation.passwordRequired")),
});

export const registerSchema: yup.ObjectSchema<RegisterRequest> = yup.object({
  name: yup.string().required(t("validation.nameRequired")),
  email: yup.string().email(t("validation.emailInvalid")).required(t("validation.emailRequired")),
  password: yup
    .string()
    .min(8, t("validation.passwordMin"))
    .required(t("validation.passwordRequired")),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], t("validation.passwordMismatch"))
    .required(t("validation.confirmPasswordRequired")),
});
