// api/customerApi.ts
// Thin re-export layer — use the real API functions directly where possible.

import { getHomeData } from "./homeApi";
import { getServiceDetails } from "./serviceApi";

/* ================= HOME API ================= */

export const getHome = async () => {
  return getHomeData();
};

/* ================= SERVICE DETAIL API ================= */

export const getServiceDetail = async (id: string) => {
  return getServiceDetails(id);
};