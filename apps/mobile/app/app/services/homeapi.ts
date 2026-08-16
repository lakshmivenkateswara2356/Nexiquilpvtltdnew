import { apiRequest } from "./apiClient";

export const getHomeData = async () => {
  return apiRequest<any>("/api/v1/customer/appointments/home");
};