// src/core/api/authapi.ts
// Session persistence is managed exclusively by AuthContext.
// These functions only make HTTP calls and return response.data.

import axiosClient from "./axiosClient";
import { AUTH, USERS } from "./apiConstants";

/* ---------------- LOGIN ---------------- */
export const loginEmail = async (email: string, password: string) => {
  const response = await axiosClient.post(AUTH.LOGIN_EMAIL, { email, password });
  return response.data;
};

/* ---------------- LOGIN OTP REQUEST ---------------- */
export const requestOtp = async (phone: string) => {
  const response = await axiosClient.post(AUTH.LOGIN_OTP_REQUEST, { phone });
  return response.data;
};

/* ---------------- LOGIN OTP VERIFY ---------------- */
export const verifyOtp = async (phone: string, otp: string) => {
  const response = await axiosClient.post(AUTH.LOGIN_OTP_VERIFY, { phone, otp });
  return response.data;
};

/* ---------------- CUSTOMER REGISTER ---------------- */
export const registerUser = async (data: {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  password: string;
  confirmPassword: string;
}) => {
  const response = await axiosClient.post(USERS.REGISTER_CUSTOMER, data);
  return response.data;
};

/* ---------------- BUSINESS REGISTER ---------------- */
export const registerBusinessUser = async (data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}) => {
  const response = await axiosClient.post(USERS.REGISTER_BUSINESS, data);
  return response.data;
};

/* ---------------- VERIFY SIGNUP OTP ---------------- */
export const verifySignupOtp = async (phone: string, otp: string) => {
  const response = await axiosClient.post(USERS.VERIFY_PHONE, { phone, otp });
  return response.data;
};

/* ---------------- FORGOT PASSWORD ---------------- */
export const forgotPasswordRequest = async (phone: string) => {
  const response = await axiosClient.post(AUTH.FORGOT_PASSWORD_REQ, { phone });
  return response.data;
};

/* ---------------- RESET PASSWORD ---------------- */
export const resetPassword = async ({
  phone, otp, newPassword, confirmPassword,
}: {
  phone: string; otp: string; newPassword: string; confirmPassword: string;
}) => {
  const response = await axiosClient.post(AUTH.FORGOT_PASSWORD_RST, {
    phone, otp, newPassword, confirmPassword,
  });
  return response.data;
};

/* ---------------- REFRESH TOKEN ---------------- */
export const refreshAuthToken = async () => {
  const refreshToken = localStorage.getItem("refreshToken");
  const response = await axiosClient.post(AUTH.REFRESH_TOKEN, { refreshToken });
  return response.data;
};

/* ---------------- LOGOUT ---------------- */
export const logoutUser = async () => {
  const refreshToken = localStorage.getItem("refreshToken");
  await axiosClient.post(AUTH.LOGOUT, { refreshToken });
  // AuthContext.clearAuth() is the canonical cleanup — it also removes userId.
  // These removals are a safety net in case logoutUser is called outside AuthContext.
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("roles");
  localStorage.removeItem("userId");
  return { message: "Logged out successfully" };
};