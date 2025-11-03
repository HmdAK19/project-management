import * as yup from "yup";
import type { LoginRequest, RegisterRequest } from "@features/auth/types";

export const loginSchema: yup.ObjectSchema<LoginRequest> = yup.object({
  email: yup.string().email("ایمیل معتبر نیست").required("ایمیل الزامی است"),
  password: yup
    .string()
    .min(6, "رمز عبور حداقل باید ۶ کاراکتر باشد")
    .required("رمز عبور الزامی است"),
});

export const registerSchema: yup.ObjectSchema<RegisterRequest> = yup.object({
  name: yup.string().required("نام الزامی است"),
  email: yup.string().email("ایمیل معتبر نیست").required("ایمیل الزامی است"),
  password: yup
    .string()
    .min(6, "رمز عبور حداقل باید ۶ کاراکتر باشد")
    .required("رمز عبور الزامی است"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "رمزها مطابقت ندارند")
    .required("تأیید رمز عبور الزامی است"),
});
