// mockAuthApi.ts

export const requestOtp = async (
  name: string,
  phone: string
) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        newUser: true,
        message: "OTP queued for delivery",
        expiryTime: 300,
        requestId: "req_1717840000000",
      });
    }, 1000);
  });
};

export const verifyOtp = async (
  phone: string,
  otp: string
) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (otp === "12345") {
        resolve({
          token: "mock-access-token",
          refreshToken: "mock-refresh-token",
          roles: ["CUSTOMER"],
        });
      } else {
        reject({
          message: "Invalid OTP",
        });
      }
    }, 1000);
  });
};

export const login = async (
  email: string,
  password: string
) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (
        email === "test@test.com" &&
        password === "123456"
      ) {
        resolve({
          token: "mock-access-token",
          refreshToken: "mock-refresh-token",
          roles: ["CUSTOMER"],
        });
      } else {
        reject({
          message: "Invalid credentials",
        });
      }
    }, 1000);
  });
};

export const registerCustomer = async (
  data: any
) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Customer registered",
      });
    }, 1000);
  });
};

export const forgotPassword = async (
  phone: string
) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "OTP sent",
      });
    }, 1000);
  });
};

export const resetPassword = async (
  phone: string,
  otp: string,
  password: string
) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Password reset successful",
      });
    }, 1000);
  });
};

export const logout = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
      });
    }, 500);
  });
};