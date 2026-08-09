import { API_BASE_URL } from "@/shared/config/env";
import axios from "axios";

import { setupInterceptors } from "@shared/api/axios/interceptors";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

setupInterceptors(axiosClient);

export default axiosClient;
