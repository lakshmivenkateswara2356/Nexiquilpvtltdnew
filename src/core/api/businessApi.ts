import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

export const getBusinessProfile = async (businessId: string) => {
  const response = await API.get(`/business/${businessId}`);
  return response.data;
};