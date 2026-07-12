import axiosClient from "./axiosClient";
import { APPOINTMENTS } from "./apiConstants";

export const getCalendarAvailability = async (
  serviceId: string,
  pricingOptionId: string,
  fromDate: string,
  toDate: string
) => {
  const response = await axiosClient.get(
    APPOINTMENTS.AVAILABILITY_CAL(serviceId),
    { params: { pricingOptionId, fromDate, toDate, view: "MONTH" } }
  );
  return response.data;
};

export const getDayAvailability = async (
  serviceId: string,
  pricingOptionId: string,
  date: string
) => {
  const response = await axiosClient.get(
    APPOINTMENTS.AVAILABILITY_DAY(serviceId),
    { params: { pricingOptionId, date } }
  );
  return response.data;
};