// src/features/home/services/filtersApi.ts

import axios from "../../../core/api/apiClient";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export interface AvailableFilters {
  categories: string[];
  subCategories: string[];
  serviceModes: string[];
  pricingStrategies: string[];
  cities: string[];
}

export async function getAvailableFilters(): Promise<AvailableFilters> {
  try {
    const response = await api.get("/customer/appointments/home");

console.log("FULL RESPONSE JSON");
console.log(JSON.stringify(response.data, null, 2));

console.log("RAW RESPONSE");
console.log(response.data);

console.log("AVAILABLE FILTERS");
console.log(response.data?.availableFilters);

    return (
      response.data?.availableFilters ?? {
        categories: [],
        subCategories: [],
        serviceModes: [],
        pricingStrategies: [],
        cities: [],
      }
    );
  } catch (error) {
    console.error("FILTER API ERROR:", error);

    return {
      categories: [],
      subCategories: [],
      serviceModes: [],
      pricingStrategies: [],
      cities: [],
    };
  }
}