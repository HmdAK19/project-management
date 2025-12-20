import * as yup from "yup";
import type { BoardFormValues } from "@features/boards/types";

export const boardSchema: yup.ObjectSchema<BoardFormValues> = yup.object({
  name: yup.string().required("نام برد الزامی است"),
});
