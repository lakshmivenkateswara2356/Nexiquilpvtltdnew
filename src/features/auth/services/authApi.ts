import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // change later
});

export const sendOtp = (phone: string) => {
  return API.post("/auth/send-otp", { phone });
};

export const verifyOtp = (phone: string, otp: string) => {
  return API.post("/auth/verify-otp", { phone, otp });
};

export const loginEmail = (email: string, password: string) => {
  return API.post("/auth/login", { email, password });
};

export const registerUser = (data: any) => {
  return API.post("/auth/register", data);
};

export default API;