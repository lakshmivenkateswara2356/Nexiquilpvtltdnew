// // services/authApi.ts

// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://your-api-url.com", // temporary
// });

// export const login = (data: {
//   email: string;
//   password: string;
// }) => api.post("/login", data);

// export const requestOtp = (phone: string) =>
//   api.post("/login/otp", { phone });

// export const verifyOtp = (phone: string, otp: string) =>
//   api.post("/login/verify-otp", { phone, otp });


// services/authApi.ts

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/* ---------------- LOGIN ---------------- */

export const loginEmail = async (
  email: string,
  password: string
) => {
  await delay(1000);

  if (
    email === "test@gmail.com" &&
    password === "123456"
  ) {
    const response = {
      token: "dummy-access-token",
      refreshToken: "dummy-refresh-token",
      roles: ["CUSTOMER"],
    };

    localStorage.setItem("token", response.token);
    localStorage.setItem(
      "refreshToken",
      response.refreshToken
    );

    return response;
  }

  throw new Error("Invalid email or password");
};

/* ---------------- PHONE OTP ---------------- */

export const requestOtp = async (phone: string) => {
  await delay(1000);

  if (!phone) {
    throw new Error("Phone number is required");
  }

  return {
    success: true,
    message: "OTP sent successfully",
    expiryTime: 300,
    requestId: "REQ123456",
  };
};

export const verifyOtp = async (
  phone: string,
  otp: string
) => {
  await delay(1000);

  if (otp !== "123456") {
    throw new Error("Invalid OTP");
  }

  const response = {
    token: "dummy-access-token",
    refreshToken: "dummy-refresh-token",
    roles: ["CUSTOMER"],
  };

  localStorage.setItem("token", response.token);
  localStorage.setItem(
    "refreshToken",
    response.refreshToken
  );

  return response;
};

/* ---------------- REGISTER ---------------- */

export const registerUser = async (data: {
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone: string;
  password: string;
}) => {
  await delay(1200);

  return {
    success: true,
    newUser: true,
    message: "Registration successful. OTP sent.",
    expiryTime: 300,
    requestId: "REG123456",
  };
};

/* ---------------- VERIFY SIGNUP OTP ---------------- */

export const verifySignupOtp = async (
  phone: string,
  otp: string
) => {
  await delay(1000);

  if (otp !== "123456") {
    throw new Error("Invalid OTP");
  }

  const response = {
    token: "dummy-access-token",
    refreshToken: "dummy-refresh-token",
    roles: ["CUSTOMER"],
  };

  localStorage.setItem("token", response.token);
  localStorage.setItem(
    "refreshToken",
    response.refreshToken
  );

  return response;
};

/* ---------------- FORGOT PASSWORD ---------------- */

export const forgotPasswordRequest = async (
  phone: string
) => {
  await delay(1000);

  if (!phone) {
    throw new Error("Phone number is required");
  }

  return {
    success: true,
    message: "OTP sent successfully",
    expiryTime: 300,
    requestId: "FORGOT123",
  };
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
  await delay(1200);

  if (otp !== "123456") {
    throw new Error("Invalid OTP");
  }

  if (newPassword !== confirmPassword) {
    throw new Error("Passwords do not match");
  }

  return {
    message:
      "Password reset successfully. Please sign in again.",
  };
};

/* ---------------- REFRESH TOKEN ---------------- */

export const refreshToken = async () => {
  await delay(500);

  return {
    token: "new-dummy-access-token",
    refreshToken: "new-dummy-refresh-token",
    roles: ["CUSTOMER"],
  };
};

/* ---------------- LOGOUT ---------------- */

export const logoutUser = async () => {
  await delay(500);

  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");

  return {
    message: "Logged out successfully",
  };
};