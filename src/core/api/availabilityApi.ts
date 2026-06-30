import api from "./apiClient";

export const getCalendarAvailability = async (
  serviceId: string,
  pricingOptionId: string,
  fromDate: string,
  toDate: string
) => {
  const response = await api.get(
    `/customer/appointments/services/${serviceId}/availability/calendar`,
    {
      params: {
        pricingOptionId,
        fromDate,
        toDate,
        view: "MONTH",
      },
    }
  );

  return response.data;
};


export const getDayAvailability = async (
  serviceId: string,
  pricingOptionId: string,
  date: string
) => {
  const response = await api.get(
    `/customer/appointments/services/${serviceId}/availability`,
    {
      params: {
        pricingOptionId,
        date,
      },
    }
  );

  return response.data;
};