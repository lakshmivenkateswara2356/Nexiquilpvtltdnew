// src/features/appointments/services/filtersApi.ts

import axiosClient from "../../../core/api/axiosClient";
import { APPOINTMENTS } from "../../../core/api/apiConstants";

export interface AvailableFilters {
  categories: string[];
  subCategories: string[];
  serviceModes: string[];
  pricingStrategies: string[];
  cities: string[];
}

export async function getAvailableFilters(): Promise<AvailableFilters> {
  try {
    const response = await axiosClient.get(APPOINTMENTS.HOME);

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