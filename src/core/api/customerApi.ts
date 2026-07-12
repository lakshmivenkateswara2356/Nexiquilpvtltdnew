// api/customerApi.ts

import {getHomeData} from "../api/homeApi";
import {getServiceDetails }from "../api/serviceApi";

const USE_MOCK = true;

/* ================= HOME API ================= */

export const getHome = async () => {
  if (USE_MOCK) {
    return getHomeData;
  }

  const res = await fetch("/api/home");
  return res.json();
};

/* ================= SERVICE DETAIL API ================= */

export const getServiceDetail = async (id: string) => {
  if (USE_MOCK) {
    return getServiceDetails;
  }

  const res = await fetch(`/api/services/${id}`);
  return res.json();
};