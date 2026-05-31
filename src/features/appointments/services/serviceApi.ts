import { Service } from "../services/service";

/* ================= SERVICE API ================= */

import {
  mockServiceDetails,
} from "../../../core/api/serviceApi";

/* ================= LOCATION CACHE ================= */

const locationCache = new Map<string, string>();

/* ================= GET LOCATION NAME ================= */

const getLocationName = async (
  lat: number,
  lng: number
) => {

  const key = `${lat},${lng}`;

  /* ---------- CACHE CHECK ---------- */
  if (locationCache.has(key)) {
    return locationCache.get(key)!;
  }

  try {

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=YOUR_GOOGLE_API_KEY`
    );

    const data = await response.json();

    const location =
      data?.results?.[0]?.formatted_address ||
      "Nearby";

    /* ---------- SAVE CACHE ---------- */
    locationCache.set(key, location);

    return location;

  } catch (error) {

    console.log("Location Error:", error);

    return "Nearby";
  }
};

/* ================= GET SERVICES ================= */

export const getServices = async (): Promise<Service[]> => {

  const serviceArray = [
    mockServiceDetails,
  ];

  const services = await Promise.all(
    serviceArray.map(async (item: any) => ({

      id: item.serviceId,
      businessId: item.businessId,
      category: item.categoryName,
      title: item.serviceName,
      name: item.businessName,

      /* ================= HUMAN LOCATION ================= */

      location:
        item.businessLatitude &&
        item.businessLongitude
          ? await getLocationName(
              item.businessLatitude,
              item.businessLongitude
            )
          : "Nearby",

      /* ================= RAW COORDINATES ================= */

      latitude: item.businessLatitude,
      longitude: item.businessLongitude,

      /* ================= PRICE ================= */

      price:
        item?.pricingOptions?.[0]?.price || 0,

      /* ================= RATING ================= */

      rating: item.averageRating,

      /* ================= MODES ================= */

      meetingTypes:
        item.serviceModes?.map((mode: string) =>
          mode.replaceAll("_", " ")
        ) || [],

      /* ================= IMAGE ================= */

      image:
        item?.serviceImages?.[0]?.url ||
        "https://via.placeholder.com/400x400?text=Service",

      isActive: true,
    }))
  );

  console.log("SERVICES:", services);

  return services;
};