import { Service } from "../services/service";

import { homeApiResponse } from "../../../core/api/homeApi";

/* ================= TYPES ================= */

export interface ServicesResponse {
  content: Service[];

  page: number;

  size: number;

  totalElements: number;

  totalPages: number;

  hasMore: boolean;
}

/* ================= GET SERVICES ================= */

export const getServicesAll = async (
  page: number = 0,
  size: number = 20
): Promise<ServicesResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      /* ================= ALL SERVICES ================= */

      const allServices = [
        ...(homeApiResponse?.discoverySections?.topPicks || []),

        ...(homeApiResponse?.discoverySections?.eliteServices || []),

        ...(homeApiResponse?.discoverySections?.newRegistrations || []),

        ...(homeApiResponse?.discoverySections?.servicesNearYou || []),

        ...(homeApiResponse?.serviceFeed || []),
      ];

      /* ================= PAGINATION ================= */

      const start = page * size;

      const end = start + size;

      const paginatedData = allServices.slice(
        start,
        end
      );

      /* ================= MAP DATA ================= */

      const services: Service[] =
        paginatedData.map(
          (item: any, index: number) => ({
            id: `${item.serviceId}-${start}-${index}`,

            businessId:
              item.businessId || "",

            category:
              item.categoryName || "",

            title:
              item.serviceName || "",

            name:
              item.businessName || "",

            location:
              item.distanceInKm
                ? `${item.distanceInKm} km away`
                : "Nearby",

            price:
              item.minPrice || 0,

            rating:
              item.averageRating || 0,

            meetingTypes:
              item.serviceModes?.map(
                (mode: string) =>
                  mode.replaceAll("_", " ")
              ) || [],

            image:
              item.primaryImageUrl ||
              "https://via.placeholder.com/400x400?text=Service",

            isActive:
              item.isInstant ?? true,
          })
        );

      /* ================= RESPONSE ================= */

      resolve({
        content: services,

        page,

        size,

        totalElements:
          allServices.length,

        totalPages: Math.ceil(
          allServices.length / size
        ),

        hasMore:
          end < allServices.length,
      });
    }, 400);
  });
};