import i18n from "i18next";
import * as yup from "yup";

import { NAMESPACES } from "@app/i18n";

import type { LoginRequest, RegisterRequest } from "../types";

const t = (key: string) =>
  i18n.t(key, { lng: i18n.language, ns: NAMESPACES.auth });

export const loginSchema: yup.ObjectSchema<LoginRequest> = yup.object({
  email: yup
    .string()
    .trim()
    .max(254, () => t("validation.emailMax"))
    .email(t("validation.emailInvalid"))
    .required(t("validation.emailRequired")),
  password: yup
    .string()
    .min(8, t("validation.passwordMin"))
    .max(128, () => t("validation.passwordMax"))
    .required(t("validation.passwordRequired")),
});

export const registerSchema: yup.ObjectSchema<RegisterRequest> = yup.object({
  name: yup.string().trim().required(t("validation.nameRequired"))
    .min(2, () => t("validation.nameMin"))
    .max(100, () => t("validation.nameMax")),
  email: yup
    .string()
    .trim()
    .max(254, () => t("validation.emailMax"))
    .email(t("validation.emailInvalid"))
    .required(t("validation.emailRequired")),
  password: yup
    .string()
    .min(8, t("validation.passwordMin"))
    .max(128, () => t("validation.passwordMax"))
    .test("utf8-limit", () => t("validation.passwordBytes"),
      (value) => !value || new TextEncoder().encode(value).length <= 72)
    .required(t("validation.passwordRequired")),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], t("validation.passwordMismatch"))
    .required(t("validation.confirmPasswordRequired")),
});
