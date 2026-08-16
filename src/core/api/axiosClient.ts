// src/core/api/axiosClient.ts

import axios, { AxiosError } from "axios";
import { AUTH, PUBLIC_ROUTES } from "./apiConstants";

const BASE_URL = import.meta.env.VITE_BASE_URL ?? "http://localhost:8000";

/**
 * Single Axios instance for all API calls.
 * baseURL points at the API Gateway — all path constants in apiConstants.ts
 * are absolute from this root (e.g. /api/v1/auth/login).
 */
const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request interceptor — attach JWT ───────────────────────────────────────
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    // Use exact match: strip query string before comparing so
    // /api/v1/auth/login?foo=bar still matches /api/v1/auth/login.
    const urlPath = config.url?.split("?")[0] ?? "";
    const isPublicRoute = PUBLIC_ROUTES.some((route) => urlPath === route);

    if (token && !isPublicRoute) {
  config.headers.Authorization = `Bearer ${token}`;

  console.log("🔐 AUTH DEBUG");
  console.log("URL:", config.url);
  console.log("Token exists:", !!token);
  console.log("Authorization:", config.headers.Authorization);
  console.log("Is public route:", isPublicRoute);
} else {
  console.log("❌ AUTH NOT ATTACHED");
  console.log("URL:", config.url);
  console.log("Token exists:", !!token);
  console.log("Is public route:", isPublicRoute);
}

    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Token refresh state ─────────────────────────────────────────────────────
let isRefreshing = false;
// Queue of callbacks waiting for the new token { resolve, reject }
let pendingQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const flushQueue = (newToken: string | null, error: unknown = null) => {
  pendingQueue.forEach(({ resolve, reject }) =>
    newToken ? resolve(newToken) : reject(error)
  );
  pendingQueue = [];
};

/**
 * Plain axios instance used ONLY for the refresh call so it never goes
 * through this interceptor and causes an infinite loop.
 */
const refreshClient = axios.create({ baseURL: BASE_URL });

// ─── Response interceptor — auto-refresh on 401 ──────────────────────────────
axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as typeof error.config & {
      _retry?: boolean;
    };

    // Only intercept 401s that are NOT the refresh endpoint itself
    // and that we haven't already retried.
    if (
      error.response?.status !== 401 ||
      originalRequest?._retry ||
      originalRequest?.url === AUTH.REFRESH_TOKEN
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      // Another request already kicked off a refresh — queue this one.
      return new Promise((resolve, reject) => {
        pendingQueue.push({
          resolve: (token) => {
            originalRequest!.headers!["Authorization"] = `Bearer ${token}`;
            resolve(axiosClient(originalRequest!));
          },
          reject,
        });
      });
    }

    originalRequest!._retry = true;
    isRefreshing = true;

    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
      // No refresh token stored — force logout immediately.
      clearSessionAndRedirect();
      return Promise.reject(error);
    }

    try {
      const { data } = await refreshClient.post<{
        token: string;
        refreshToken: string;
        roles: string[];
      }>(AUTH.REFRESH_TOKEN, { refreshToken });

      // Persist new tokens.
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
      if (data.roles) {
        localStorage.setItem("roles", JSON.stringify(data.roles));
      }

      // Flush queued requests with the new token.
      flushQueue(data.token);

      // Retry the original request with the new token.
      originalRequest!.headers!["Authorization"] = `Bearer ${data.token}`;
      return axiosClient(originalRequest!);
    } catch (refreshError) {
      flushQueue(null, refreshError);
      clearSessionAndRedirect();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

function clearSessionAndRedirect() {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("roles");
  localStorage.removeItem("userId");
  // Redirect to login. Use replace so the back-button doesn't return here.
  window.location.replace("/");
}

export default axiosClient;