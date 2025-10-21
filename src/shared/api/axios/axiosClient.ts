import axios from "axios";
import { setupInterceptors } from "@shared/api/axios/interceptors";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

setupInterceptors(axiosClient);

export default axiosClient;
