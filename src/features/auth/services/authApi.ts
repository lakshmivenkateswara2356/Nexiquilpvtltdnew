import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

console.log("API Base URL:", import.meta.env.VITE_API_BASE_URL);

export const sendOtp = (phone: string) => {
  return API.post("/login/otp", { phone });
};

export const verifyOtp = (phone: string, otp: string) => {
  return API.post("/login/verify-otp", { phone, otp });
};

export const loginEmail = (email: string, password: string) => {
  return API.post("/login", { email, password });
};

export const registerCustomer = (data: any) => {
  return API.post("/users/register/customer", data);
};

export const registerBusiness = (data: any) => {
  return API.post("/users/register/business", data);
};

export const verifyPhone = (phone: string, otp: string) => {
  return API.post("/users/verify-phone", {
    phone,
    otp,
  });
};

export default API;