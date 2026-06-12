// src/core/api/authapi.ts

import axiosClient from "./axiosClient";

/* ---------------- LOGIN ---------------- */

export const loginEmail = async (
  email: string,
  password: string
) => {
  const response = await axiosClient.post(
    "/login",
    {
      email,
      password,
    }
  );

  const data = response.data;

  localStorage.setItem("token", data.token);

  localStorage.setItem(
    "refreshToken",
    data.refreshToken
  );

  localStorage.setItem(
    "roles",
    JSON.stringify(data.roles || [])
  );

  return data;
};

/* ---------------- LOGIN OTP REQUEST ---------------- */

export const requestOtp = async (
  phone: string
) => {
  const response = await axiosClient.post(
    "/login/otp",
    {
      phone,
    }
  );

  return response.data;
};

/* ---------------- LOGIN OTP VERIFY ---------------- */

export const verifyOtp = async (
  phone: string,
  otp: string
) => {
  const response = await axiosClient.post(
    "/login/verify-otp",
    {
      phone,
      otp,
    }
  );

  const data = response.data;

  localStorage.setItem("token", data.token);

  localStorage.setItem(
    "refreshToken",
    data.refreshToken
  );

  localStorage.setItem(
    "roles",
    JSON.stringify(data.roles || [])
  );

  return data;
};

/* ---------------- CUSTOMER REGISTER ---------------- */

export const registerUser = async (
  data: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
    password: string;
    confirmPassword: string;
  }
) => {
  const response = await axiosClient.post(
    "/users/register/customer",
    data
  );

  return response.data;
};

/* ---------------- VERIFY SIGNUP OTP ---------------- */

export const verifySignupOtp = async (
  phone: string,
  otp: string
) => {
  const response = await axiosClient.post(
    "/users/verify-phone",
    {
      phone,
      otp,
    }
  );

  const data = response.data;

  localStorage.setItem("token", data.token);

  localStorage.setItem(
    "refreshToken",
    data.refreshToken
  );

  localStorage.setItem(
    "roles",
    JSON.stringify(data.roles || [])
  );

  return data;
};

/* ---------------- FORGOT PASSWORD ---------------- */

export const forgotPasswordRequest =
  async (phone: string) => {
    const response = await axiosClient.post(
      "/forgot-password/request",
      {
        phone,
      }
    );

    return response.data;
  };

/* ---------------- RESET PASSWORD ---------------- */

export const resetPassword = async ({
  phone,
  otp,
  newPassword,
  confirmPassword,
}: {
  phone: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}) => {
  const response = await axiosClient.post(
    "/forgot-password/reset",
    {
      phone,
      otp,
      newPassword,
      confirmPassword,
    }
  );

  return response.data;
};

/* ---------------- REFRESH TOKEN ---------------- */

export const refreshAuthToken =
  async () => {
    const refreshToken =
      localStorage.getItem(
        "refreshToken"
      );

    const response =
      await axiosClient.post(
        "/refresh",
        {
          refreshToken,
        }
      );

    const data = response.data;

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "refreshToken",
      data.refreshToken
    );

    localStorage.setItem(
      "roles",
      JSON.stringify(data.roles || [])
    );

    return data;
  };

/* ---------------- LOGOUT ---------------- */

export const logoutUser = async () => {
  const refreshToken =
    localStorage.getItem(
      "refreshToken"
    );

  await axiosClient.post(
    "/logout",
    {
      refreshToken,
    }
  );

  localStorage.removeItem("token");

  localStorage.removeItem(
    "refreshToken"
  );

  localStorage.removeItem("roles");

  return {
    message:
      "Logged out successfully",
  };
};