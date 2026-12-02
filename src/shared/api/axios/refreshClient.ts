import { API_BASE_URL } from "@/shared/config/env";
import axios from "axios";

export const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  withCredentials: true,
});
