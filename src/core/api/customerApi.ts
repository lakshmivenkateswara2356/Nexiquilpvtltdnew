// api/customerApi.ts

import mockHome from "../mock/home.mock";
import mockService from "../mock/service.mock";
import mockCalendar from "../mock/calendar.mock";
import mockDay from "../mock/day.mock";

// toggle switch
const USE_MOCK = true;

export const getHome = async () => {
  if (USE_MOCK) return mockHome;

  const res = await fetch("/api/home");
  return res.json();
};

export const getServiceDetail = async (id: string) => {
  if (USE_MOCK) return mockService;

  const res = await fetch(`/api/services/${id}`);
  return res.json();
};