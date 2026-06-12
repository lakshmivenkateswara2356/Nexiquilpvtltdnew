// api/customerApi.ts

import {homeApiResponse} from "../api/homeApi";
import {mockServiceDetails }from "../api/serviceApi";

const USE_MOCK = true;

/* ================= HOME API ================= */

export const getHome = async () => {
  if (USE_MOCK) {
    return homeApiResponse;
  }

  const res = await fetch("/api/home");
  return res.json();
};

/* ================= SERVICE DETAIL API ================= */

export const getServiceDetail = async (id: string) => {
  if (USE_MOCK) {
    return mockServiceDetails;
  }

  const res = await fetch(`/api/services/${id}`);
  return res.json();
};