import * as yup from "yup";
import i18n from "i18next";

import { NAMESPACES } from "@app/i18n/namespaces";
import type { LoginRequest, RegisterRequest } from "@features/auth";

const t = (key: string) =>
  i18n.t(key, { lng: i18n.language, ns: NAMESPACES.auth });

export const loginSchema: yup.ObjectSchema<LoginRequest> = yup.object({
  email: yup
    .string()
    .email(t("validation.emailInvalid"))
    .required(t("validation.emailRequired")),
  password: yup
    .string()
    .min(8, t("validation.passwordMin"))
    .required(t("validation.passwordRequired")),
});

export const registerSchema: yup.ObjectSchema<RegisterRequest> = yup.object({
  name: yup.string().required(t("validation.nameRequired")),
  email: yup
    .string()
    .email(t("validation.emailInvalid"))
    .required(t("validation.emailRequired")),
  password: yup
    .string()
    .min(8, t("validation.passwordMin"))
    .required(t("validation.passwordRequired")),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], t("validation.passwordMismatch"))
    .required(t("validation.confirmPasswordRequired")),
});
