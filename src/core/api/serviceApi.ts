import axios from "axios";

const servicesClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

export const getServiceDetails = async (serviceId: string | number) => {
  const response = await servicesClient.get(
    `/customer/appointments/services/${serviceId}`
  );
  return response.data;
};