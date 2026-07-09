import axiosClient from "./axiosClient";
import { PROVIDERS } from "./apiConstants";

export const getBusinessProfile = async (businessId: string) => {
  const response = await axiosClient.get(PROVIDERS.PROFILE(businessId));
  return response.data;
};