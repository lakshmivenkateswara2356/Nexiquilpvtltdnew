import { Service } from "../services/service";
import { getHomeData } from "../../../core/api/homeApi";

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
  try {
    const homeData = await getHomeData();

    const allServices = [
      ...(homeData?.discoverySections?.topPicks || []),

      ...(homeData?.discoverySections?.eliteServices || []),

      ...(homeData?.discoverySections?.newRegistrations || []),

      ...(homeData?.discoverySections?.servicesNearYou || []),

      ...(homeData?.serviceFeed || []),
    ];

    const start = page * size;

    const end = start + size;

    const paginatedData = allServices.slice(start, end);

    const services: Service[] = paginatedData.map(
      (item: any, index: number) => ({
        id: item.serviceId
          ? `${item.serviceId}-${start}-${index}`
          : `${start}-${index}`,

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

    return {
      content: services,

      page,

      size,

      totalElements:
        homeData?.totalElements ||
        allServices.length,

      totalPages:
        homeData?.totalPages ||
        Math.ceil(allServices.length / size),

      hasMore:
        end <
        (homeData?.totalElements ||
          allServices.length),
    };
  } catch (error) {
    console.error(
      "Failed to load services:",
      error
    );

    return {
      content: [],
      page,
      size,
      totalElements: 0,
      totalPages: 0,
      hasMore: false,
    };
  }
};