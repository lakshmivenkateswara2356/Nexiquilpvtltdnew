import axiosClient from "./axiosClient";
import { APPOINTMENTS } from "./apiConstants";

export const getServiceDetails = async (serviceId: string) => {
  const response = await axiosClient.get(
    APPOINTMENTS.SERVICE_DETAIL(serviceId)
  );
  return response.data;
};