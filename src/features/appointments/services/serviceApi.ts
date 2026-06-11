import { Service } from "../services/service";

import { homeApiResponse } from "../../../core/api/homeApi";

export const getServices = async (): Promise<Service[]> => {
  const serviceArray =
    homeApiResponse?.discoverySections?.topPicks || [];

  const services: Service[] = serviceArray.map(
    (item: any) => ({
      id: item.serviceId || "",

      businessId: item.businessId || "",

      category: item.categoryName || "",

      title: item.serviceName || "",

      name: item.businessName || "",

      location: item.distanceInKm
        ? `${item.distanceInKm} km away`
        : "Nearby",

      price: item.minPrice || 0,

      rating: item.averageRating || 0,

      meetingTypes:
        item.serviceModes?.map((mode: string) =>
          mode.replaceAll("_", " ")
        ) || [],

      image:
        item.primaryImageUrl ||
        "https://via.placeholder.com/400x400?text=Service",

      isActive: item.isInstant ?? true,
    })
  );

  console.log("TOP PICKS:", services);

  return services;
};