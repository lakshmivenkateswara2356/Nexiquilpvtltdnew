import { apiRequest } from "./apiClient";

export const requestOtp = async (name: string, phone: string) => {
  const response = await apiRequest<{ success: boolean; message?: string; otp?: string }>(
    "/api/v1/auth/login/otp",
    {
      method: "POST",
      body: JSON.stringify({ name, phone }),
    }
  );

  return {
    success: true,
    otp: response.otp,
    message: response.message || "OTP sent",
  };
};

export const verifyOtp = async (phone: string, otp: string) => {
  const response = await apiRequest<{ success: boolean; message?: string }>(
    "/api/v1/auth/login/verify-otp",
    {
      method: "POST",
      body: JSON.stringify({ phone, otp }),
    }
  );

  return {
    success: response.success ?? true,
    message: response.message || "OTP verified",
  };
};