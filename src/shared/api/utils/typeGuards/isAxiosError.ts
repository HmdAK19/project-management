import axios from "axios";
import type { AxiosError } from "axios";

export const isAxiosError = <T = unknown>(
  error: unknown,
): error is AxiosError<T> => axios.isAxiosError(error);
