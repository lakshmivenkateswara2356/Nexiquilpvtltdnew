// src/core/api/axiosclient.ts

import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    // Public endpoints that should NOT receive Authorization header
    const publicRoutes = [
      "/login",
      "/login/otp",
      "/login/verify-otp",
      "/users/register/customer",
      "/users/verify-phone",
      "/forgot-password/request",
      "/forgot-password/reset",
      "/refresh",
    ];

    const isPublicRoute = publicRoutes.some((route) =>
      config.url?.includes(route)
    );

    if (token && !isPublicRoute) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;